import { FC } from 'react';
import { NavigationProp, Route } from '@react-navigation/native';
import { LookUpScreen } from './LookUpScreen';

export type LookUpModalRouteParams = {
  text: string;
  // The language of the text. The modal looks it up in this language,
  // translated into the language the user pairs it with.
  sourceLanguage?: string;
};

type Props = {
  route: Route<string, any>;
  navigation: NavigationProp<any>;
};

export const LookUpModal: FC<Props> = ({ route, navigation }) => {
  const { text, sourceLanguage } = route.params as LookUpModalRouteParams;
  return (
    <LookUpScreen
      navigation={navigation}
      initialText={text}
      sourceLanguage={sourceLanguage}
      isModal={true}
    ></LookUpScreen>
  );
};
