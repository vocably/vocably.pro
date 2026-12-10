import { FC, PropsWithChildren, ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { DimensionValue, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '../ThemeProvider';
import { CustomSurface } from '../ui/CustomSurface';

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

// Grey placeholder for a line of text in the illustrations
const Bar: FC<{ width?: DimensionValue; flex?: number; color?: string }> = ({
  width,
  flex,
  color,
}) => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        height: 8,
        borderRadius: 4,
        width,
        flex,
        backgroundColor: color ?? theme.colors.inputBg,
      }}
    />
  );
};

const Illustration: FC<PropsWithChildren> = ({ children }) => (
  <CustomSurface style={{ padding: 16, gap: 10 }}>{children}</CustomSurface>
);

const Step: FC<{ number: number; children: ReactNode }> = ({
  number,
  children,
}) => {
  const theme = useAppTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View
        style={{
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: theme.colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 1,
        }}
      >
        <Text style={{ color: theme.colors.onPrimary, fontWeight: 'bold' }}>
          {number}
        </Text>
      </View>
      <Text style={[styles.text, { flex: 1 }]}>{children}</Text>
    </View>
  );
};

// A selected word with the iOS edit menu above it
const SelectTextIllustration: FC = () => {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const menuBg = theme.dark ? 'rgb(72, 72, 74)' : 'rgb(44, 44, 46)';
  const highlight = `rgba(${theme.colors.primaryRgb}, 0.25)`;

  const handle = (position: 'start' | 'end') => (
    <View
      style={{
        position: 'absolute',
        [position === 'start' ? 'left' : 'right']: -2,
        top: position === 'start' ? -5 : 0,
        bottom: position === 'start' ? 0 : -5,
        width: 2,
        backgroundColor: theme.colors.primary,
        justifyContent: position === 'start' ? 'flex-start' : 'flex-end',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: theme.colors.primary,
        }}
      />
    </View>
  );

  return (
    <Illustration>
      <View style={styles.row}>
        <Bar flex={1} />
        <Bar width="30%" />
      </View>

      <View style={{ alignItems: 'center', marginTop: 4 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: menuBg,
            borderRadius: 10,
            paddingVertical: 8,
            paddingHorizontal: 4,
          }}
        >
          {[t('tips.iosTranslator.copy'), t('tips.iosTranslator.lookUp')].map(
            (label) => (
              <View key={label} style={{ flexDirection: 'row' }}>
                <Text
                  style={{
                    color: 'rgba(255, 255, 255, 0.75)',
                    paddingHorizontal: 10,
                    fontSize: 14,
                  }}
                >
                  {label}
                </Text>
                <View
                  style={{
                    width: StyleSheet.hairlineWidth,
                    backgroundColor: 'rgba(255, 255, 255, 0.35)',
                  }}
                />
              </View>
            )
          )}
          <Text
            style={{
              color: 'white',
              paddingHorizontal: 10,
              fontSize: 14,
              fontWeight: 'bold',
            }}
          >
            {t('tips.iosTranslator.translate')}
          </Text>
        </View>
        <View
          style={{
            width: 12,
            height: 12,
            marginTop: -7,
            backgroundColor: menuBg,
            transform: [{ rotate: '45deg' }],
          }}
        />
      </View>

      <View style={styles.row}>
        <Bar width="22%" />
        <View
          style={{
            flex: 1,
            height: 20,
            justifyContent: 'center',
            paddingHorizontal: 6,
            backgroundColor: highlight,
          }}
        >
          <Bar color={theme.colors.onSurface} />
          {handle('start')}
          {handle('end')}
        </View>
        <Bar width="30%" />
      </View>
      <View style={styles.row}>
        <Bar width="40%" />
        <Bar flex={1} />
      </View>
      <View style={styles.row}>
        <Bar width="65%" />
      </View>
    </Illustration>
  );
};

// Vocably's sheet on top of another app
const SheetIllustration: FC = () => {
  const theme = useAppTheme();
  return (
    <Illustration>
      <View style={{ gap: 10, opacity: 0.5 }}>
        <View style={styles.row}>
          <Bar flex={1} />
          <Bar width="25%" />
        </View>
        <View style={styles.row}>
          <Bar width="55%" />
        </View>
      </View>

      <View
        style={{
          marginTop: 4,
          marginHorizontal: -8,
          marginBottom: -8,
          padding: 14,
          paddingTop: 8,
          gap: 12,
          borderRadius: 16,
          backgroundColor: theme.colors.background,
          borderWidth: 1,
          borderColor: theme.colors.divider,
          boxShadow: theme.dark
            ? '0px 4px 16px rgba(0, 0, 0, 0.4)'
            : '0px 4px 16px rgba(16, 24, 40, 0.12)',
        }}
      >
        <View
          style={{
            alignSelf: 'center',
            width: 36,
            height: 5,
            borderRadius: 3,
            backgroundColor: theme.colors.inputBgFocused,
          }}
        />
        <View style={styles.row}>
          <Icon name="translate" size={18} color={theme.colors.primary} />
          <Text style={{ fontWeight: 'bold', color: theme.colors.primary }}>
            Vocably
          </Text>
        </View>
        <View style={[styles.row, { gap: 12 }]}>
          <View style={{ flex: 1, gap: 8 }}>
            <View style={styles.row}>
              <View
                style={{
                  width: '45%',
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: theme.colors.onSurface,
                }}
              />
              <Icon
                name="volume-high"
                size={16}
                color={theme.colors.inputIconColor}
              />
            </View>
            <Bar width="75%" color={`rgba(${theme.colors.primaryRgb}, 0.5)`} />
            <Bar width="55%" />
          </View>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="plus" size={22} color={theme.colors.onPrimary} />
          </View>
        </View>
      </View>
    </Illustration>
  );
};

// The Translation page of iOS Default Apps settings with Vocably checked
const SettingsIllustration: FC<{ path: string[] }> = ({ path }) => {
  const theme = useAppTheme();

  const appIcon = (content: ReactNode, backgroundColor: string) => (
    <View
      style={{
        width: 28,
        height: 28,
        borderRadius: 7,
        backgroundColor,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {content}
    </View>
  );

  return (
    <Illustration>
      <View style={[styles.row, { flexWrap: 'wrap', gap: 2 }]}>
        {path.map((item, index) => (
          <View key={item} style={[styles.row, { gap: 2 }]}>
            <Text
              style={{
                fontSize: 14,
                color: theme.colors.inputIconColor,
                fontWeight: index === path.length - 1 ? 'bold' : 'normal',
              }}
            >
              {item}
            </Text>
            {index < path.length - 1 && (
              <Icon
                name="chevron-right"
                size={16}
                color={theme.colors.inputIconColor}
              />
            )}
          </View>
        ))}
      </View>

      <View
        style={{
          borderRadius: 12,
          backgroundColor: theme.colors.inputBg,
          paddingHorizontal: 12,
        }}
      >
        <View style={[styles.row, { gap: 12, paddingVertical: 10 }]}>
          {appIcon(
            <Icon name="translate" size={18} color="white" />,
            'rgb(142, 142, 147)'
          )}
          <Bar width="35%" color={theme.colors.inputBgFocused} />
        </View>
        <View
          style={{
            height: StyleSheet.hairlineWidth,
            marginLeft: 40,
            backgroundColor: theme.colors.inputIconColor,
          }}
        />
        <View style={[styles.row, { gap: 12, paddingVertical: 10 }]}>
          {appIcon(
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>
              V
            </Text>,
            theme.colors.primary
          )}
          <Text style={{ flex: 1, fontWeight: 'bold' }}>Vocably</Text>
          <Icon name="check" size={22} color={theme.colors.primary} />
        </View>
      </View>
    </Illustration>
  );
};

type Props = {
  onOpenSettings: () => void;
};

export const IosTranslatorInstructions: FC<Props> = ({ onOpenSettings }) => {
  const { t } = useTranslation();
  const bold = <Text style={{ fontWeight: 'bold' }} />;
  const path = [
    t('tips.iosTranslator.apps'),
    t('tips.iosTranslator.defaultApps'),
    t('tips.iosTranslator.translation'),
  ];

  return (
    <View style={{ gap: 16, paddingBottom: 32 }}>
      <Text style={styles.text}>{t('tips.iosTranslator.intro')}</Text>

      <Text variant="titleMedium" style={{ marginTop: 8 }}>
        {t('tips.iosTranslator.howItWorks')}
      </Text>
      <Step number={1}>
        <Trans
          i18nKey="tips.iosTranslator.step1"
          values={{ translate: t('tips.iosTranslator.translate') }}
          components={{ bold }}
        />
      </Step>
      <SelectTextIllustration />
      <Step number={2}>{t('tips.iosTranslator.step2')}</Step>
      <SheetIllustration />

      <Text variant="titleMedium" style={{ marginTop: 8 }}>
        {t('tips.iosTranslator.setUp')}
      </Text>
      <Step number={3}>
        <Trans
          i18nKey="tips.iosTranslator.step3"
          values={{ path: path.join(' › ') }}
          components={{ bold }}
        />
      </Step>
      <SettingsIllustration path={path} />
      <Button
        testID="ios-translator-open-settings"
        mode="contained"
        icon="cog-outline"
        onPress={onOpenSettings}
        style={{ marginTop: 8 }}
      >
        {t('tips.iosTranslator.openSettings')}
      </Button>
    </View>
  );
};
