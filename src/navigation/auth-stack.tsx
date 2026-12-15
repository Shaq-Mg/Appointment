
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthRoute } from '../constants/auth-keys';

import Login from '../screens/auth/login';
import Register from '../screens/auth/register';

const Stack = createNativeStackNavigator()

export default function AuthStack() {
    return (
        <Stack.Navigator initialRouteName={AuthRoute.login}>
            <Stack.Screen name={AuthRoute.login} component={Login} options={{
                title: 'Sign In',
                headerLargeTitle: true,
            }} />
            <Stack.Screen name={AuthRoute.register} component={Register} options={{
                title: 'Create Account',
                headerLargeTitle: true,
                headerBackVisible: false
            }} />
        </Stack.Navigator>
    )
}