//app/ conductor/ styles.ts

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F3F4F6',
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },

  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontWeight: '600',
  },

  confirmButton: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },

  confirmText: {
    color: '#FFF',
    fontWeight: '700',
  },

  /* PASS CARD */
  passCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginTop: 24,
    overflow: 'hidden',
  },

  passHeader: {
    backgroundColor: '#1E3A8A',
    padding: 14,
  },

  passHeaderTitle: { color: '#FFF', fontWeight: '700' },
  passHeaderSub: { color: '#E5E7EB', fontSize: 12 },
  passId: { color: '#FFF', fontSize: 12, marginTop: 4 },

  passBody: {
    flexDirection: 'row',
    padding: 14,
    gap: 12,
  },

  passPhoto: {
    width: 70,
    height: 90,
    borderRadius: 8,
  },

  passName: {
    fontWeight: '700',
    marginBottom: 4,
  },

  passText: {
    fontSize: 13,
    color: '#374151',
  },
});