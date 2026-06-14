const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Отслеживаем весь монорепозиторий
config.watchFolders = [workspaceRoot];

// 2. Указываем пути поиска модулей
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// 3. ТОТАЛЬНЫЙ ПЕРЕХВАТ: перенаправляем react, react-dom и все их подпути (jsx-runtime и т.д.)
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Проверяем строго 'react' или подпути вроде 'react/jsx-runtime'
  // Важно: .startsWith('react/') с косой чертой, чтобы не задеть 'react-native'
  if (moduleName === 'react' || moduleName.startsWith('react/')) {
    return context.resolveRequest(
      context,
      path.resolve(projectRoot, 'node_modules', moduleName),
      platform
    );
  }

  if (moduleName === 'react-dom' || moduleName.startsWith('react-dom/')) {
    return context.resolveRequest(
      context,
      path.resolve(projectRoot, 'node_modules', moduleName),
      platform
    );
  }

  // Для всех остальных пакетов (включая react-native) используем стандартную логику
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;