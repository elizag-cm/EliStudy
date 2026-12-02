import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import MateriasScreen from '../screens/MateriasScreen';
import TarefasScreen from '../screens/TarefasScreen';
import BarraAbas from './BarraAbas';

const Tabs = createBottomTabNavigator();

// Configuração das rotas. Cada Tabs.Screen é uma aba do app.
export function Routes() {
  return (
    <Tabs.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BarraAbas {...props} />}
    >
      <Tabs.Screen
        name="Materias"
        component={MateriasScreen}
        options={{
          tabBarLabel: 'Matérias',
          tabBarIcon: ({ focused, size, color }) => (
            <Ionicons name={focused ? 'book' : 'book-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Tarefas"
        component={TarefasScreen}
        options={{
          tabBarLabel: 'Tarefas',
          tabBarIcon: ({ focused, size, color }) => (
            <Ionicons name={focused ? 'checkbox' : 'checkbox-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
}
