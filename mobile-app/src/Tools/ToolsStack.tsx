import { FC } from 'react';

import { createStackNavigator } from '@react-navigation/stack';
import { Header } from '../Header';
import { HowToEditCardsScreen } from './HowToEditCardsScreen';
import { HowToGroupCardsScreen } from './HowToGroupCardsScreen';
import { HowToImportAndExportScreen } from './HowToImportAndExportScreen';
import { HowToSetUpIosTranslatorScreen } from './HowToSetUpIosTranslatorScreen';
import { HowToViewStudyStatisticsScreen } from './HowToViewStudyStatisticsScreen';
import { ToolsScreen } from './ToolsScreen';
import { useTranslation } from 'react-i18next';

const Stack = createStackNavigator();

export const ToolsStack: FC = () => {
  const { t } = useTranslation();
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        header: Header,
      }}
    >
      <Stack.Screen
        name="MainMenu"
        options={{
          title: t('nav.tools'),
        }}
        component={ToolsScreen}
      />

      <Stack.Screen
        name="HowToEditCards"
        options={{}}
        component={HowToEditCardsScreen}
      />
      <Stack.Screen
        name="HowToGroupCards"
        options={{}}
        component={HowToGroupCardsScreen}
      />
      <Stack.Screen
        name="HowToImportAndExport"
        options={{}}
        component={HowToImportAndExportScreen}
      />
      <Stack.Screen
        name="HowToSetUpIosTranslator"
        options={{}}
        component={HowToSetUpIosTranslatorScreen}
      />
      <Stack.Screen
        name="HowToViewStudyStatistics"
        options={{}}
        component={HowToViewStudyStatisticsScreen}
      />
    </Stack.Navigator>
  );
};
