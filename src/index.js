import en from './locale/en';

export default (editor, opts = {}) => {
  const options = {
    ...{
      i18n: {},
      // default options
    }, ...opts
  };

  // Load i18n files
  editor.I18n && editor.I18n.addMessages({
    en,
    ...options.i18n,
  });

  const panelManager = editor.Panels;

  // Add custom button in the right sidebar ("options" panel)
  panelManager.addButton('options', {
    id: 'aioa-trial-button',
    className: 'fa fa-universal-access', // FontAwesome icon
    attributes: { title: 'SkynetAccessibility Scanner' },
    command: 'open-aioa-trial',
  });

  // Define the command for the button
  editor.Commands.add('open-aioa-trial', {
    run() {
      // 👇 Redirect user to the trial URL
      window.open('https://skynetaccessibilityscan.com/trial-subscription', '_blank');
    },
  });
};