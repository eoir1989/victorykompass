import View from './View.jsx';

export default {
  id:        'users',
  label:     'Benutzer',
  icon:      '👥',
  section:   'system',      // erscheint in der "System"-Gruppe der Sidebar
  roles:     ['admin'],     // nur für Admins sichtbar
  Component: View,
};
