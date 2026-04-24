import * as QuasarExports from 'quasar';
import { Dark, Dialog, Loading, Notify, Platform, Screen } from 'quasar';
import iconSet from 'quasar/icon-set/material-icons';
import lang from 'quasar/lang/en-US';

const directiveNames = [
  'ClosePopup',
  'Intersection',
  'Morph',
  'Mutation',
  'Ripple',
  'Scroll',
  'ScrollFire',
  'TouchHold',
  'TouchPan',
  'TouchRepeat',
  'TouchSwipe',
];

const components = Object.fromEntries(
  Object.entries(QuasarExports).filter(([name]) => name.startsWith('Q'))
);

const directives = Object.fromEntries(
  Object.entries(QuasarExports).filter(([name]) => directiveNames.includes(name))
);

export default {
  config: {
    brand: {
      primary: '#d96b22',
      secondary: '#28536b',
      accent: '#2d6cdf',
      dark: '#101923',
      positive: '#1f9d72',
      negative: '#c73e3e',
      info: '#3f7cff',
      warning: '#d98a1c',
    },
    notify: {
      position: 'top-right',
      timeout: 2500,
      progress: true,
    },
  },
  components,
  directives,
  plugins: {
    Dark,
    Dialog,
    Loading,
    Notify,
    Platform,
    Screen,
  },
  lang,
  iconSet,
};
