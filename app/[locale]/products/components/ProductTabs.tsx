'use client';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { supabase } from '@/lib/supabase';
import ProductSpecsTable from './ProductSpecsTable';
import PlatformSearchButtons from './PlatformSearchButtons';
import SimilarItemResult from './SimilarItemResult';

interface Ingredient {
  name: string;
  order: number | null;
  spec_id?: string | null;
}

interface WhiteLabelItem {
  id: string;
  title: string;
  brand_name: string;
  image_url: string | null;
  primary_spec_id: string | null;
  product_types?: string[];
}

interface ProductTabsProps {
  product: any;
  activeSpec: any;
  ingredients: Ingredient[];
  productId: string;
  locale: string;
  q?: string;
  type?: string[];
  fragranceFree?: boolean;
  sulfateFree?: boolean;
  siliconeFree?: boolean;
  unit?: 'metric' | 'imperial';
}

const PAGE_SIZE = 5;

export default function ProductTabs({
  product,
  activeSpec,
  ingredients,
  productId,
  locale,
  q,
  type,
  fragranceFree,
  sulfateFree,
  siliconeFree,
  unit = 'metric'
}: ProductTabsProps) {
  const t = useTranslations('ProductTabs');
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'similar'>('description');
  const [alternatives, setAlternatives] = useState<WhiteLabelItem[]>([]);
  const [totalSimilarCount, setTotalSimilarCount] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);

  const fetchTotalCount = async () => {
    try {
      const { data, error } = await supabase
        .rpc('get_white_label_alternatives_count', {
          current_product_id: productId,
          p_locale: locale
        });
      if (error) throw error;
      setTotalSimilarCount(data || 0);
    } catch (err) {
      console.error('Failed to fetch total similar count:', err);
    }
  };

  const fetchAlternatives = async (resetList = false) => {
    if (loading || (!resetList && !hasMore)) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .rpc('get_white_label_alternatives', {
          current_product_id: productId,
          p_locale: locale,
          p_offset: resetList ? 0 : offset,
          p_limit: PAGE_SIZE
        });
      if (error) throw error;
      if (data && data.length > 0) {
        const mapped = data.map((item: any) => ({
          id: item.product_id,
          title: item.title,
          brand_name: item.brand_name,
          image_url: item.display_image_url,
          primary_spec_id: item.spec_id,
          product_types: item.product_types || [],
        }));
        const uniqueMap = new Map<string, WhiteLabelItem>();
        mapped.forEach((item: WhiteLabelItem) => {
          if (!uniqueMap.has(item.id)) {
            uniqueMap.set(item.id, item);
          }
        });
        const uniqueItems = Array.from(uniqueMap.values());

        if (resetList) {
          setAlternatives(uniqueItems);
          setOffset(PAGE_SIZE);
        } else {
          const existingIds = new Set(alternatives.map(a => a.id));
          const newItems = uniqueItems.filter(item => !existingIds.has(item.id));
          setAlternatives(prev => [...prev, ...newItems]);
          setOffset(prev => prev + PAGE_SIZE);
        }
        setHasMore(uniqueItems.length === PAGE_SIZE);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Failed to fetch alternatives:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialLoaded) {
      fetchTotalCount();
      fetchAlternatives(true);
      setInitialLoaded(true);
    }
  }, [productId, locale]);

  const visibleIngredients = ingredients.filter(ing =>
    !ing.spec_id || ing.spec_id === activeSpec.id
  );

  // Build tabs – conditionally include Similar only if count > 0
  const tabs = [{ id: 'description', label: t('description') }];
  if (visibleIngredients.length > 0) {
    tabs.push({ id: 'ingredients', label: t('ingredients') });
  }
  if (totalSimilarCount > 0) {
    tabs.push({
      id: 'similar',
      label: t('similar') + ` (${totalSimilarCount})`
    });
  }

  const isValidTab = tabs.find(t => t.id === activeTab);
  const finalActiveTab = isValidTab ? activeTab : tabs[0].id;

  return (
    <div className="bg-surface rounded-xl overflow-hidden border border-border shadow-sm">
      <div className="flex border-b border-border overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 min-w-fit whitespace-nowrap px-4 py-3 text-sm sm:text-base text-center font-medium transition-colors ${
              finalActiveTab === tab.id
                ? 'text-foreground bg-primary/10'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-6">
        {/* Description Tab */}
        {finalActiveTab === 'description' && (
          <div className="space-y-8">
            {product.description && (
              <div>
                <p className="text-foreground/90 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
            <ProductSpecsTable
              product={{
                ...activeSpec,
                brand_name: product.brand_name,
                brand_website: product.brand_website,
                fragrance_free: product.fragrance_free,
                sulfate_free: product.sulfate_free,
                silicone_free: product.silicone_free,
              }}
              unit={unit}
            />
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        )}

        {/* Ingredients Tab */}
        {finalActiveTab === 'ingredients' && (
          <div>
            {visibleIngredients.length > 0 ? (
              <ul className="space-y-2">
                {visibleIngredients.map((ingredient, index) => (
                  <li key={`${ingredient.name}-${index}`} className="flex items-start gap-3 py-2">
                    <div className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground/90">{ingredient.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted italic">{t('noIngredients')}</p>
            )}
            <PlatformSearchButtons productTitle={product.title} />
          </div>
        )}

        {/* Similar Items Tab */}
        {finalActiveTab === 'similar' && (
          <div className="space-y-6">
            <div className="space-y-4">
              {alternatives.map((item) => (
                <SimilarItemResult
                  key={item.id}
                  item={item}
                  search={q || ''}
                  types={type || []}
                  fragranceFree={fragranceFree || false}
                  sulfateFree={sulfateFree || false}
                  siliconeFree={siliconeFree || false}
                  unit={unit}
                />
              ))}
              {alternatives.length > 0 && (
                <div className="text-center mt-4">
                  {hasMore ? (
                    <button
                      onClick={() => fetchAlternatives(false)}
                      disabled={loading}
                      className="text-primary hover:text-primary/80 font-medium text-sm disabled:opacity-50"
                    >
                      {loading ? t('loadingMore') : t('showMore')}
                    </button>
                  ) : (
                    alternatives.length > PAGE_SIZE && (
                      <button
                        onClick={() => fetchAlternatives(true)}
                        className="text-primary hover:text-primary/80 font-medium text-sm"
                      >
                        {t('showLess')}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}