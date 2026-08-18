import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchCollection, fetchSingle } from '../lib/cms.js';

export function useCmsCollection(endpoint, options = {}) {
  const { i18n } = useTranslation();
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const optionsKey = JSON.stringify(options);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchCollection(endpoint, i18n.language, JSON.parse(optionsKey))
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ data: null, loading: false, error });
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, i18n.language, optionsKey]);

  return state;
}

// Ищет одну запись коллекции по значению нелокализованного поля (например slug).
export function useCmsEntry(endpoint, filterField, filterValue) {
  const { i18n } = useTranslation()
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    if (!filterValue) {
      setState({ data: null, loading: false, error: null })
      return
    }

    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: null }))

    fetchCollection(endpoint, i18n.language, {
      filters: { [`filters[${filterField}][$eq]`]: filterValue },
    })
      .then((data) => {
        if (!cancelled) setState({ data: data?.[0] ?? null, loading: false, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ data: null, loading: false, error })
      })

    return () => {
      cancelled = true
    }
  }, [endpoint, filterField, filterValue, i18n.language])

  return state
}

export function useCmsSingle(endpoint) {
  const { i18n } = useTranslation();
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchSingle(endpoint, i18n.language)
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ data: null, loading: false, error });
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint, i18n.language]);

  return state;
}

// Контакты/реквизиты сайта нужны в шапке, подвале и на нескольких страницах —
// общий хук поверх useCmsSingle('site-setting').
export function useSiteSettings() {
  return useCmsSingle('site-setting');
}
