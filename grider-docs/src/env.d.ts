/// <reference types="astro/client" />

// Translation keys contributed by @elcoosp/docs-toolkit (see
// `node_modules/@elcoosp/docs-toolkit/i18n/en.json`). Starlight only types
// built-in keys plus `StarlightApp.I18n` augmentations, and the toolkit's
// interpolations (`cmdk.*`, `pageActions.*`, ...) are stripped from the
// user-translation schema, so register them here for `astro check`.
declare global {
  namespace StarlightApp {
    interface I18n {
      'apiDrift.phantomWarning': string;
      'apiDrift.reportTitle': string;
      'cmdk.actionAskAi': string;
      'cmdk.actionAskAiDesc': string;
      'cmdk.actionChangelog': string;
      'cmdk.actionChangelogDesc': string;
      'cmdk.actionCopyMd': string;
      'cmdk.actionCopyMdDesc': string;
      'cmdk.actionLangSwitch': string;
      'cmdk.actionLangSwitchDesc': string;
      'cmdk.actionTheme': string;
      'cmdk.actionThemeDesc': string;
      'cmdk.actionZen': string;
      'cmdk.actionZenDesc': string;
      'cmdk.ariaLabel': string;
      'cmdk.button': string;
      'cmdk.changelog': string;
      'cmdk.clear': string;
      'cmdk.close': string;
      'cmdk.copy': string;
      'cmdk.filter': string;
      'cmdk.graphConnections': string;
      'cmdk.groupAi': string;
      'cmdk.groupLanguage': string;
      'cmdk.groupWorkspace': string;
      'cmdk.lessAi': string;
      'cmdk.moreAi': string;
      'cmdk.nav': string;
      'cmdk.newTab': string;
      'cmdk.open': string;
      'cmdk.pin': string;
      'cmdk.placeholder': string;
      'conceptTrail.ariaLabel': string;
      'conceptTrail.label': string;
      'diataxis.explanation': string;
      'diataxis.explanationDesc': string;
      'diataxis.howTo': string;
      'diataxis.howToDesc': string;
      'diataxis.reference': string;
      'diataxis.referenceDesc': string;
      'diataxis.tutorials': string;
      'diataxis.tutorialsDesc': string;
      'glossary.eyebrow': string;
      'glossary.readMore': string;
      'linkPreview.blog': string;
      'linkPreview.changelog': string;
      'linkPreview.explanation': string;
      'linkPreview.guide': string;
      'linkPreview.overview': string;
      'linkPreview.reference': string;
      'linkPreview.tutorial': string;
      'llms.changelog': string;
      'llms.explanation': string;
      'llms.fullSubtitle': string;
      'llms.guides': string;
      'llms.localeLabel': string;
      'llms.optional': string;
      'llms.overview': string;
      'llms.reference': string;
      'llms.smallSubtitle': string;
      'llms.tutorials': string;
      'pageActions.aiHeader': string;
      'pageActions.copied': string;
      'pageActions.copy': string;
      'pageActions.copyError': string;
      'pageActions.copyTitle': string;
      'pageActions.linkCopied': string;
      'pageActions.openAi': string;
      'pageActions.share': string;
      'pageActions.shareTitle': string;
      'pageActions.source': string;
      'pageActions.sourceTitle': string;
      'sinceBadges.breaking': string;
      'sinceBadges.deprecated': string;
      'sinceBadges.new': string;
      'snippetDrift.importPhantom': string;
      'snippetDrift.reportTitle': string;
      'snippetDrift.syntaxError': string;
      'snippetDrift.versionDrift': string;
    }
  }
}

export {};
