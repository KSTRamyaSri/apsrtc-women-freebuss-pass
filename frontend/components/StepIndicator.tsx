// components/ StepIndicator.tsx


import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../Styles/theme';

export function StepIndicator({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <View style={styles.container}>
      {steps.map((_, index) => (
        <View key={index} style={styles.row}>
          <View
            style={[
              styles.step,
              index <= currentStep && styles.activeStep,
            ]}
          >
            <Text
              style={[
                styles.stepText,
                index <= currentStep && styles.activeText,
              ]}
            >
              {index + 1}
            </Text>
          </View>

          {index < steps.length - 1 && <View style={styles.line} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  step: {
    width: 26,
    height: 26,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
  },
  activeStep: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  stepText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.muted,
  },
  activeText: {
    color: '#fff',
  },
  line: {
    width: 28,
    height: 2,
    backgroundColor: theme.colors.border,
    marginHorizontal: 6,
  },
});