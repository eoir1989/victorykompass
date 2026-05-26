// ════════════════════════════════════════════════════════════
// MODULES REGISTRY
// ════════════════════════════════════════════════════════════
// Hier werden alle Module der App registriert. Die Sidebar und
// das Routing lesen diese Liste — sie wissen NICHTS darüber, was
// die Module konkret tun.
//
// So fügst Du ein neues Modul hinzu:
//   1. Lege einen Ordner an: src/modules/dein-modul/
//   2. Erstelle dort eine index.jsx, die ein Manifest exportiert:
//
//        import View from './View.jsx';
//        export default {
//          id: 'dein-modul',
//          label: 'Dein Modul',
//          icon: '🚀',
//          section: 'modules',        // 'modules' | 'system'
//          roles: ['normal','editor','admin'],
//          Component: View,
//        };
//
//   3. Importiere es hier und füge es zum MODULES-Array hinzu:
//
//        import deinModul from './modules/dein-modul/index.jsx';
//        export const MODULES = [...alleAnderen, deinModul];
//
// Mehr ist nicht zu tun. Sidebar, Routing und Permissions reagieren
// automatisch.
// ════════════════════════════════════════════════════════════

import dashboardModule from './modules/dashboard/index.jsx';
import dailyModule     from './modules/daily/index.jsx';
import logbuchModule   from './modules/logbuch/index.jsx';
import usersModule     from './modules/users/index.jsx';

export const MODULES = [
  dashboardModule,
  dailyModule,
  logbuchModule,
  usersModule,
];

// Hilfsfunktionen, die die Sidebar und das Routing nutzen
export function modulesForRole(role) {
  return MODULES.filter(m => !m.roles || m.roles.includes(role));
}

export function findModule(id) {
  return MODULES.find(m => m.id === id);
}

// Standard-Modul nach Login
export const DEFAULT_MODULE_ID = 'dashboard';
