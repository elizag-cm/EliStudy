import { Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import styles from '../components/BottomNav/styles';

// Recebe state (aba ativa), descriptors (opções de cada aba) e navigation (para trocar de aba).
export default function BarraAbas({ state, descriptors, navigation }) {
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const ativa = state.index === index;
        const cor = ativa ? colors.primary : colors.muted;
        const rotulo = options.tabBarLabel ?? route.name;

        return (
          <Pressable key={route.key} style={styles.item} onPress={() => navigation.navigate(route.name)}>
            {options.tabBarIcon && options.tabBarIcon({ focused: ativa, color: cor, size: 26 })}
            <Text style={[styles.label, ativa && styles.labelActive]}>{rotulo}</Text>
          </Pressable>
        );
      })}
    </SafeAreaView>
  );
}
