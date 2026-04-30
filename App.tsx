import React from 'react';
import { ThemeProvider } from '@shopify/restyle';
import theme from './src/ui/theme';
import './src/core/i18n';
import MainNavigator from './src/navigation';

function App(): React.JSX.Element {
  return (
    <ThemeProvider theme={theme}>
      <MainNavigator />
    </ThemeProvider>
  );
}

export default App;
