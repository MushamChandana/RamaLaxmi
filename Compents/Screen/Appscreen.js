import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image, StatusBar, TouchableOpacity } from 'react-native'
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSafeAreaInsets,SafeAreaView } from 'react-native-safe-area-context';


import AddMember from './Addmember'
import AboutScreen from './AboutScreen'

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();



import Members from './Members';
import FormatsScreen from './FormatsScreen';
import PaymentsScreen from './PaymentsScreen';
import Dashboad from './Dashboad';
import Profile from './Profile'
import ApiGetExample from './ApiGetExample'


const commonHeader = ({ navigation }) => ({
    headerStyle: { backgroundColor: '#4F46E5' },
    headerTintColor: '#fff',
    headerTitleStyle: { fontWeight: 'bold', fontSize: 22 },
    headerTitleAlign: 'center',
    headerBackVisible: false,
    title: 'ELE RAMACHANDRAM',
     statusBarColor: '#4F46E5',
  statusBarStyle: 'light',

    headerLeft: () => (
        <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={{ marginLeft: 10 }}
        >
            <Icon name="menu" size={30} color="#fff" />
        </TouchableOpacity>
    ),
});

const backHeader = ({ navigation }) => ({
    headerShown: true,

    title: 'ELE RAMACHANDRAM',

    headerStyle: {
        backgroundColor: '#4F46E5',
    },

    headerTintColor: '#fff',
     

    headerTitleStyle: {
        fontWeight: 'bold',
    },

    headerTitleAlign: 'center',

    headerLeft: () => (
        <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginLeft: 10 }}
        >
            <Icon name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
    ),
})

const DashboardStack = () => (
    <Stack.Navigator

        screenOptions={commonHeader}>
        <Stack.Screen name="Dashboad" component={Dashboad} />
    </Stack.Navigator>
);
const MembersStack = () => (
    <Stack.Navigator screenOptions={commonHeader}>
        <Stack.Screen name="Members" component={Members} />
    </Stack.Navigator>
);
const FormatsStack = () => (
    <Stack.Navigator screenOptions={commonHeader}>
        <Stack.Screen name="Formats" component={FormatsScreen} />
    </Stack.Navigator>
);
const PaymentsStack = () => (
    <Stack.Navigator screenOptions={commonHeader}>
        <Stack.Screen name="Payments" component={PaymentsScreen} />
    </Stack.Navigator>
);
const TabNavigator = () => {
    const insets = useSafeAreaInsets()

    return (

        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#4CAF50',
                tabBarInactiveTintColor: '#777',
                tabBarStyle: {
                    height: 60 + insets.bottom,
                    paddingBottom: insets.bottom,
                },
                tabBarIcon: ({ color, size }) => {
                    let iconName;

                    if (route.name === 'Members') iconName = 'group';
                    else if (route.name === 'Formats') iconName = 'description';
                    else if (route.name === 'Payments') iconName = 'payment';
                    else if (route.name === 'Dashboad') iconName = 'home';

                    return <Icon name={iconName} size={size} color={color} />;
                },
            })}


        >
            <Tab.Screen name="Dashboad" component={DashboardStack} />
            <Tab.Screen name="Members" component={MembersStack} />
            <Tab.Screen name="Formats" component={FormatsStack} />
            <Tab.Screen name="Payments" component={PaymentsStack} />
        </Tab.Navigator>
    )
}

const DrawerNavigator = () => {
    return (
        <Drawer.Navigator
            screenOptions={{ headerShown: false }}>
            <Drawer.Screen name="Home" component={TabNavigator} />
            <Drawer.Screen name="Profile" component={Profile} />
            <Drawer.Screen name="ApiGetExample" component={ApiGetExample} />

            
        </Drawer.Navigator>
    );
};


const Appscreen = () => {
    return (

        <NavigationContainer>
            {/* <StatusBar
                backgroundColor="red"
                barStyle="light-content"
            /> */}
    
             <RootStack.Navigator screenOptions={{ headerShown: false }}>

                {/* Main App */}
                <RootStack.Screen name="MainDrawer"  component={DrawerNavigator}/>

                {/* No Bottom Tab Here */}
                <RootStack.Screen name="AddMember" component={AddMember}options={backHeader} />
                <RootStack.Screen name="About" component={AboutScreen} options={backHeader} />

            </RootStack.Navigator>
        </NavigationContainer>
    );
}
export default Appscreen