import React, { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { ItineraryStop } from '../../types/place';
import { colors, radius, shadows, spacing, typography } from '../../theme';

const MAP_HEIGHT = 132;

interface MapPoint {
  x: number;
  y: number;
  order: number;
}

function layoutStops(
  stops: ItineraryStop[],
  width: number,
  height: number,
): MapPoint[] {
  if (stops.length === 0) {
    return [];
  }

  const paddingX = 24;
  const paddingY = 22;
  const innerW = width - paddingX * 2;
  const innerH = height - paddingY * 2;
  const maxDistance = Math.max(...stops.map((stop) => stop.place.distance_km), 1);

  return stops.map((stop, index) => {
    const progress =
      stops.length === 1 ? 0.5 : index / Math.max(stops.length - 1, 1);
    const wave = Math.sin(progress * Math.PI) * 0.28;
    const distanceOffset =
      (stop.place.distance_km / maxDistance - 0.5) * 0.18;

    return {
      x: paddingX + innerW * progress,
      y: paddingY + innerH * (0.52 + wave + distanceOffset),
      order: stop.order,
    };
  });
}

function buildRoutePath(points: MapPoint[]): string {
  if (points.length === 0) {
    return '';
  }

  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');
}

interface TripMapPreviewProps {
  stops: ItineraryStop[];
}

export function TripMapPreview({ stops }: TripMapPreviewProps) {
  const { width: windowWidth } = useWindowDimensions();
  const mapWidth = windowWidth - spacing.lg * 2;

  const points = useMemo(
    () => layoutStops(stops, mapWidth, MAP_HEIGHT),
    [stops, mapWidth],
  );
  const routePath = useMemo(() => buildRoutePath(points), [points]);

  return (
    <View style={styles.container}>
      <Svg width={mapWidth} height={MAP_HEIGHT}>
        <Rect
          x={0}
          y={0}
          width={mapWidth}
          height={MAP_HEIGHT}
          rx={radius.lg}
          fill="#F3ECE6"
        />

        {[0.22, 0.48, 0.74].map((ratio) => (
          <Line
            key={`h-${ratio}`}
            x1={0}
            y1={MAP_HEIGHT * ratio}
            x2={mapWidth}
            y2={MAP_HEIGHT * ratio}
            stroke="#E6D8CF"
            strokeWidth={1}
          />
        ))}

        {[0.2, 0.45, 0.7].map((ratio) => (
          <Line
            key={`v-${ratio}`}
            x1={mapWidth * ratio}
            y1={0}
            x2={mapWidth * ratio}
            y2={MAP_HEIGHT}
            stroke="#E6D8CF"
            strokeWidth={1}
          />
        ))}

        {routePath ? (
          <Path
            d={routePath}
            stroke={colors.primary}
            strokeWidth={2.5}
            strokeDasharray="6 5"
            fill="none"
            opacity={0.75}
          />
        ) : null}

        {points.map((point) => (
          <React.Fragment key={point.order}>
            <Circle
              cx={point.x}
              cy={point.y}
              r={13}
              fill={colors.surface}
              stroke={colors.primary}
              strokeWidth={2}
            />
            <Circle cx={point.x} cy={point.y} r={9} fill={colors.primary} />
            <SvgText
              x={point.x}
              y={point.y + 4}
              fontSize={10}
              fontWeight="600"
              fill="#FFFFFF"
              textAnchor="middle"
            >
              {point.order}
            </SvgText>
          </React.Fragment>
        ))}
      </Svg>

      <View style={styles.caption}>
        <Text style={styles.captionTitle}>Jaipur route</Text>
        <Text style={styles.captionMeta}>
          {stops.length} {stops.length === 1 ? 'stop' : 'stops'} · static preview
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  caption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  captionTitle: {
    ...typography.caption,
    color: colors.textPrimary,
    fontFamily: 'Inter_600SemiBold',
  },
  captionMeta: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textTertiary,
  },
});
