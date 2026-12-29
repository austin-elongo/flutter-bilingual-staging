export const name = 'bilingual-staging';
export const routes = {
  '/v1/demo/messages': (query) => {
    const requestedLocale = query.get('locale') ?? 'en';
    const scenario = query.get('scenario') ?? 'default';
    if (!['en', 'ar'].includes(requestedLocale) ||
        !['default', 'missing_translation'].includes(scenario)) {
      return [400, { error: 'invalid_locale_or_scenario' }];
    }
    const fallbackUsed = requestedLocale === 'ar' && scenario === 'missing_translation';
    const resolvedLocale = fallbackUsed ? 'en' : requestedLocale;
    return [200, {
      requestedLocale,
      resolvedLocale,
      direction: requestedLocale === 'ar' ? 'rtl' : 'ltr',
      contentDirection: resolvedLocale === 'ar' ? 'rtl' : 'ltr',
      title: resolvedLocale === 'ar' ? 'مرحبًا' : 'Welcome',
      fallbackUsed
    }];
  }
};
