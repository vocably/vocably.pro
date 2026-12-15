import AsyncStorage from '@react-native-async-storage/async-storage';
import { CardItem, DeckSettings } from '@vocably/model';
import React, { FC, useCallback, useRef, useState } from 'react';
import { Animated, TouchableWithoutFeedback, View } from 'react-native';
import { useAsync } from '../useAsync';
import { CardBack } from './Card/CardBack';
import { CardFront } from './Card/CardFront';
import { ReverseCardBack } from './Card/ReverseCardBack';
import { ReverseCardFront } from './Card/ReverseCardFront';
import { TapDot } from './Card/TapDot';
import { Displayer } from './Displayer';

const loadTapHelperIsNeeded = () =>
  AsyncStorage.getItem('swiperTapHelperIsNeeded').then(
    (value) => value !== 'false'
  );

const setTapHelperIsNeeded = async (isNeeded: boolean) => {
  AsyncStorage.setItem('swiperTapHelperIsNeeded', isNeeded ? 'true' : 'false');
};

const CARD_PADDING = 20;

type Props = {
  autoPlay: boolean;
  playRandomExample: boolean;
  card: CardItem;
  direction: 'front' | 'back';
  deckSettings: DeckSettings;
};

export const Card: FC<Props> = ({
  card,
  autoPlay,
  playRandomExample,
  direction,
  deckSettings,
}) => {
  // Height of the side shown before the tap and of the side shown after it.
  const [initialSideHeight, setInitialSideHeight] = useState(0);
  const [flippedSideHeight, setFlippedSideHeight] = useState(0);

  const flipAnimation = useRef(new Animated.Value(0)).current;
  const flipToFrontStyle = {
    transform: [
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 180],
          outputRange: ['180deg', '360deg'],
        }),
      },
    ],
  };
  const flipToBackStyle = {
    transform: [
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 180],
          outputRange: ['0deg', '180deg'],
        }),
      },
    ],
  };

  const [isFlipped, setIsFlipped] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  const [tapHelperIsNeededResult, mutateTapHelperIsNeeded] = useAsync(
    loadTapHelperIsNeeded,
    setTapHelperIsNeeded
  );

  const flipToBack = useCallback(() => {
    setIsFlipped(true);
    Animated.timing(flipAnimation, {
      toValue: 180,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [Animated, flipAnimation, setIsFlipped]);

  const flipToFront = useCallback(() => {
    setIsFlipped(false);
    setHasChecked(true);
    Animated.timing(flipAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [Animated, flipAnimation, setIsFlipped, setHasChecked]);

  const isReverse = direction === 'back';

  const onPress = () => {
    isFlipped ? flipToFront() : flipToBack();
    mutateTapHelperIsNeeded(false);
  };

  return (
    <Displayer style={{ flexGrow: 1 }}>
      {tapHelperIsNeededResult.status === 'loaded' &&
        tapHelperIsNeededResult.value && (
          <TapDot
            style={{
              right: '10%',
              bottom: '20%',
            }}
          />
        )}
      <TouchableWithoutFeedback testID="study-card" onPress={onPress}>
        <View
          style={{
            flexGrow: 1,
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            padding: CARD_PADDING,
            // Both sides are absolutely positioned: the visible side sets the
            // height, so the surrounding ScrollView scrolls only when it is
            // too tall and centers it otherwise.
            minHeight:
              (isFlipped ? flippedSideHeight : initialSideHeight) +
              CARD_PADDING * 2,
          }}
        >
          <View
            style={{
              position: 'absolute',
              left: CARD_PADDING,
              right: CARD_PADDING,
              alignItems: 'center',
            }}
            pointerEvents="box-none"
            onLayout={(e) => setFlippedSideHeight(e.nativeEvent.layout.height)}
          >
            <Animated.View
              style={{
                backfaceVisibility: 'hidden',
                ...flipToFrontStyle,
                display: 'flex',
                maxWidth: '100%',
              }}
              pointerEvents={!isFlipped ? 'none' : 'auto'}
            >
              {isReverse ? (
                <ReverseCardBack
                  deckSettings={deckSettings}
                  autoPlay={autoPlay && isFlipped}
                  playRandomExample={playRandomExample}
                  card={card}
                  onPress={onPress}
                />
              ) : (
                <CardBack
                  deckSettings={deckSettings}
                  card={card}
                  onPress={onPress}
                />
              )}
            </Animated.View>
          </View>
          <Animated.View
            style={{
              position: 'absolute',
              backfaceVisibility: 'hidden',
              width: '100%',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              ...flipToBackStyle,
            }}
            pointerEvents={isFlipped ? 'none' : 'auto'}
            onLayout={(e) => setInitialSideHeight(e.nativeEvent.layout.height)}
          >
            {isReverse ? (
              <ReverseCardFront
                card={card}
                hasChecked={hasChecked}
                onPress={onPress}
                deckSettings={deckSettings}
              />
            ) : (
              <CardFront
                deckSettings={deckSettings}
                autoPlay={autoPlay && !isFlipped}
                playRandomExample={playRandomExample}
                card={card}
                onPress={onPress}
              />
            )}
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Displayer>
  );
};
