import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { getStoredArticles, saveStoredArticles } from '../data/articlesData.js';
import { fetchAllDbData, saveDbCollection } from '../utils/api.js';

const ArticlesContext = createContext(null);

export function ArticlesProvider({ children }) {
  const [articles, setArticles] = useState(getStoredArticles);
  const articlesRef = useRef(articles);
  articlesRef.current = articles;

  // Sincronización inicial con base de datos MySQL en Hostinger
  useEffect(() => {
    let isMounted = true;
    fetchAllDbData().then((dbData) => {
      if (!isMounted || !dbData || !dbData.success) return;
      if (Array.isArray(dbData.articles)) {
        articlesRef.current = dbData.articles;
        setArticles(dbData.articles);
        saveStoredArticles(dbData.articles);
      }
    });
    return () => { isMounted = false; };
  }, []);

  // Sincronización automática entre pestañas (Admin <-> Portal)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'cga_articles_cms_v7' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            articlesRef.current = parsed;
            setArticles(parsed);
          }
        } catch { }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const getArticle = (id) => {
    return articles.find((a) => a.id === id || a.aliasId === id);
  };

  const saveArticle = (articleData) => {
    const prev = articlesRef.current || [];
    const index = prev.findIndex((a) => a.id === articleData.id);
    let updated;
    if (index >= 0) {
      updated = [...prev];
      updated[index] = { ...updated[index], ...articleData };
    } else {
      updated = [articleData, ...prev];
    }
    articlesRef.current = updated;
    setArticles(updated);
    saveStoredArticles(updated);
    return saveDbCollection('articles', updated);
  };

  const deleteArticle = (id) => {
    const prev = articlesRef.current || [];
    const updated = prev.filter((a) => a.id !== id);
    articlesRef.current = updated;
    setArticles(updated);
    saveStoredArticles(updated);
    return saveDbCollection('articles', updated);
  };

  const toggleFeaturedByType = (id) => {
    const prev = articlesRef.current || [];
    const target = prev.find((a) => a.id === id);
    if (!target) return Promise.resolve({ ok: false, error: 'Artículo no encontrado' });
    const targetType = target.type || 'noticias';
    const nextFeatured = !target.isFeatured;
    const updated = prev.map((a) => {
      if ((a.type || 'noticias') !== targetType) return a;
      if (a.id === id) return { ...a, isFeatured: nextFeatured };
      return { ...a, isFeatured: false };
    });
    articlesRef.current = updated;
    setArticles(updated);
    saveStoredArticles(updated);
    return saveDbCollection('articles', updated);
  };

  const resetToDefaults = () => {
    articlesRef.current = [];
    setArticles([]);
    saveStoredArticles([]);
    return saveDbCollection('articles', []);
  };

  return (
    <ArticlesContext.Provider
      value={{
        articles,
        getArticle,
        saveArticle,
        deleteArticle,
        toggleFeaturedByType,
        resetToDefaults,
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}

export function useArticles() {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used within an ArticlesProvider');
  }
  return context;
}
