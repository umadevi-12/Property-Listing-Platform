
import { useMemo } from 'react';
import { properties } from '../data/properties';

const safeNumber = (v, d = 0) => (Number.isFinite(v) ? v : d);

const parseArea = (a) => {
  if (!a) return 0;
  const n = parseInt(String(a).replace(/[^0-9]/g, ''), 10);
  return Number.isFinite(n) ? n : 0;
};

const calculateSimilarity = (property, viewedProperty) => {
  let score = 0;

  if (property.type === viewedProperty.type) score += 20;

  const priceA = safeNumber(property.price, 0);
  const priceB = safeNumber(viewedProperty.price, 0);
  const priceDiff = Math.abs(priceA - priceB);
  const maxPrice = Math.max(priceA, priceB, 1);
  score += 25 * (1 - priceDiff / maxPrice);

  if (property.city && viewedProperty.city && property.city === viewedProperty.city) score += 20;
  else if (property.state && viewedProperty.state && property.state === viewedProperty.state) score += 10;

  const bedsA = safeNumber(property.beds, 1);
  const bedsB = safeNumber(viewedProperty.beds, 1);
  const bathsA = safeNumber(property.baths, 1);
  const bathsB = safeNumber(viewedProperty.baths, 1);

  const bedSim = Math.min(bedsA, bedsB) / Math.max(bedsA, bedsB, 1);
  const bathSim = Math.min(bathsA, bathsB) / Math.max(bathsA, bathsB, 1);
  score += 15 * ((bedSim + bathSim) / 2);

  const propertyAmenities = new Set(property.amenities || []);
  const viewedAmenities = new Set(viewedProperty.amenities || []);
  const overlap = [...propertyAmenities].filter(a => viewedAmenities.has(a)).length;
  const denom = Math.max(propertyAmenities.size, viewedAmenities.size, 1);
  score += 10 * (overlap / denom);

  const dateAdded = property.dateAdded ? new Date(property.dateAdded) : null;
  const daysSinceAdded = dateAdded ? (Date.now() - dateAdded.getTime()) / (1000 * 60 * 60 * 24) : 365;
  // small freshness boost (max +5, decays monthly)
  score += Math.min(5, Math.max(0, 5 - (daysSinceAdded / 30)));

  const propertyArea = parseArea(property.area);
  const viewedArea = parseArea(viewedProperty.area);
  if (propertyArea && viewedArea) {
    score += 5 * (1 - Math.abs(propertyArea - viewedArea) / Math.max(propertyArea, viewedArea));
  }

  return Math.max(0, Math.min(100, score));
};

const fallbackHeuristicRecommendations = (viewedProperties, allProperties) => {
  const recentViews = viewedProperties.slice(0, 3);

  const scored = allProperties
    .filter(p => !recentViews.some(vp => vp.id === p.id))
    .map(p => {
      const total = recentViews.reduce((sum, vp) => sum + calculateSimilarity(p, vp), 0);
      return { property: p, score: recentViews.length ? (total / recentViews.length) : 0 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);

  const good = scored.filter(i => i.score > 50).slice(0, 3);
  const others = scored.filter(i => i.score <= 50)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  return [...good, ...others].sort(() => Math.random() - 0.3).slice(0, 4).map(i => i.property);
};

export const useAIRecommendations = (viewedProperties = [], allProperties = properties) => {
  return useMemo(() => {
    if (!Array.isArray(viewedProperties) || !viewedProperties.length) return [];
    const source = Array.isArray(allProperties) && allProperties.length ? allProperties : properties;
    return fallbackHeuristicRecommendations(viewedProperties, source);
  }, [viewedProperties, allProperties]);
};
