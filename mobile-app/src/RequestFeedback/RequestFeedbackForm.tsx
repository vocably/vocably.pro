import { useNavigation } from '@react-navigation/native';
import { RateInteractionPayload } from '@vocably/model';
import React, { FC } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Text } from 'react-native-paper';
import { mobileStoreName } from '../mobilePlatform';
import { primaryShadow, useAppTheme } from '../ThemeProvider';
import { Divider } from '../ui/Divider';

export type Props = {
  style?: StyleProp<ViewStyle>;
  onAction?: (choice: RateInteractionPayload) => void;
};

export const RequestFeedbackForm: FC<Props> = ({
  style,
  onAction = () => {},
}) => {
  const theme = useAppTheme();
  const navigation = useNavigation();
  const { t } = useTranslation();
  return (
    <View style={[{ gap: 20 }, style]}>
      <Divider />
      <View style={{ gap: 4 }}>
        <Text
          variant="titleMedium"
          style={{ textAlign: 'center', fontWeight: 'bold' }}
        >
          {t('requestFeedback.question')}
        </Text>
        <Text style={{ textAlign: 'center' }}>
          {t('requestFeedback.questionSub')}
        </Text>
      </View>
      <Button
        testID="request-feedback-rate"
        mode="contained"
        style={{ boxShadow: primaryShadow(theme) }}
        onPress={() => onAction('review')}
      >
        {t('requestFeedback.rateButton', { storeName: mobileStoreName })}
      </Button>
      <View style={{ gap: 8 }}>
        <Text style={{ textAlign: 'center' }}>
          {t('requestFeedback.feedbackPrompt')}
        </Text>
        <Button
          testID="request-feedback-feedback-link"
          mode="outlined"
          onPress={() => navigation.navigate('Feedback')}
        >
          {t('requestFeedback.feedbackButton')}
        </Button>
      </View>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <Button
          testID="request-feedback-later"
          mode="text"
          textColor={theme.colors.onSurface}
          onPress={() => onAction('later')}
        >
          {t('requestFeedback.later')}
        </Button>
        <Button
          testID="request-feedback-never"
          mode="text"
          textColor={theme.colors.onSurface}
          onPress={() => onAction('never')}
        >
          {t('requestFeedback.neverAgain')}
        </Button>
      </View>
    </View>
  );
};
