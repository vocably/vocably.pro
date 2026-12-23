import { SrsItem } from '@vocably/model';
import { isNew } from '@vocably/srs/dist/esm/isNew';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from 'react-native-paper';
import {
  daysUntilReview,
  formatReviewDate,
  RESCHEDULE_DAYS,
} from './reviewSchedule';
import { useAppTheme } from './ThemeProvider';
import { CustomSurface } from './ui/CustomSurface';

type Props = {
  item: SrsItem;
  // The option that is being saved
  reschedulingDays: number | null;
  isResetting: boolean;
  onReschedule: (days: number) => void;
  onReset: () => void;
};

export const ReviewScheduleCard: FC<Props> = ({
  item,
  reschedulingDays,
  isResetting,
  onReschedule,
  onReset,
}) => {
  const theme = useAppTheme();
  const { t, i18n } = useTranslation();
  const daysLeft = daysUntilReview(item);
  const isBusy = reschedulingDays !== null || isResetting;

  return (
    <CustomSurface style={styles.surface}>
      {daysLeft !== null && (
        <View testID="review-schedule-next" style={styles.next}>
          <View
            style={[
              styles.nextIcon,
              { backgroundColor: theme.colors.inversePrimary },
            ]}
          >
            <Icon
              source="calendar-clock"
              size={24}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.nextText}>
            <Text variant="bodySmall">
              {t('editCard.reviewSchedule.nextReview')}
            </Text>
            <Text
              variant="titleMedium"
              style={{ color: theme.colors.secondary }}
            >
              {formatReviewDate(item.dueDate, i18n.language)}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
              {daysLeft === 0
                ? t('editCard.reviewSchedule.today')
                : daysLeft === 1
                  ? t('dashboard.dueDate.tomorrow')
                  : t('dashboard.dueDate.inDays', { count: daysLeft })}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.showIn}>
        <Text variant="bodySmall">{t('editCard.reviewSchedule.showIn')}</Text>
        <View
          style={[styles.options, { backgroundColor: theme.colors.inputBg }]}
        >
          {RESCHEDULE_DAYS.map((days) => {
            const isSelected = daysLeft === days;
            const color = isSelected
              ? theme.colors.onPrimary
              : theme.colors.secondary;

            return (
              <Pressable
                key={days}
                testID={`review-schedule-show-in-${days}`}
                accessibilityRole="button"
                accessibilityLabel={`${days} ${t(
                  'editCard.reviewSchedule.days'
                )}`}
                accessibilityState={{
                  selected: isSelected,
                  disabled: isBusy || isSelected,
                  busy: reschedulingDays === days,
                }}
                disabled={isBusy || isSelected}
                onPress={() => onReschedule(days)}
                style={({ pressed }) => [
                  styles.option,
                  pressed && { backgroundColor: theme.colors.inputBgFocused },
                  isSelected && { backgroundColor: theme.colors.primary },
                  isBusy && reschedulingDays !== days && styles.dimmed,
                ]}
              >
                {reschedulingDays === days ? (
                  <ActivityIndicator color={theme.colors.primary} />
                ) : (
                  <>
                    <Text variant="titleMedium" style={{ color }}>
                      {days}
                    </Text>
                    <Text
                      variant="labelSmall"
                      numberOfLines={1}
                      style={{ color }}
                    >
                      {t('editCard.reviewSchedule.days')}
                    </Text>
                  </>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      <Button
        testID="edit-card-reset-progress"
        icon="restore"
        disabled={isNew({ data: item }) || isBusy}
        loading={isResetting}
        onPress={onReset}
      >
        {t('editCard.resetStudyProgress')}
      </Button>
    </CustomSurface>
  );
};

const styles = StyleSheet.create({
  surface: {
    padding: 16,
    paddingBottom: 8,
    gap: 16,
  },
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nextIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextText: {
    flex: 1,
  },
  showIn: {
    gap: 8,
  },
  options: {
    flexDirection: 'row',
    padding: 4,
    gap: 4,
    borderRadius: 14,
  },
  option: {
    flex: 1,
    minHeight: 52,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dimmed: {
    opacity: 0.4,
  },
});
