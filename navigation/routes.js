import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import InicioScreen from '../screens/InicioScreen';
import MateriasScreen from '../screens/MateriasScreen';
import TarefasScreen from '../screens/TarefasScreen';
import ProgressoScreen from '../screens/ProgressoScreen';
import BarraAbas from './BarraAbas';

const Tabs = createBottomTabNavigator();

// Configuração das rotas. Todas as quatro telas usam a mesma navegação por abas.
export function Routes() {
  return (
    <Tabs.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BarraAbas {...props} />}
    >
      <Tabs.Screen
        name="Inicio"
        component={InicioScreen}
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ focused, size, color }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
          ),
        }}
      />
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
      <Tabs.Screen
        name="Progresso"
        component={ProgressoScreen}
        options={{
          tabBarLabel: 'Progresso',
          tabBarIcon: ({ focused, size, color }) => (
            <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
}
