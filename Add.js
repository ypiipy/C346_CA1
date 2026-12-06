import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    Alert,
    StyleSheet,
} from 'react-native';
import {datasource} from './Data';

const Add = ({navigation}) => {
    const [task, setTask] = useState('');

    return (
        <View style={styles.parent}>
            <Text style={styles.label}>Task:</Text>

            <TextInput
                style={styles.input}
                value={task}
                onChangeText={(value) => setTask(value)}
            />

            <Button
                title="Submit"
                onPress={() => {
                    if (task === '') {
                        Alert.alert('Please enter a task.');
                    } else {
                        datasource.push({key: task, done: false});
                        navigation.navigate('Home');
                    }
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        padding: 20,
        marginTop: 40,
    },

    label: {
        fontSize: 18,
        marginBottom: 5,
    },

    input: {
        borderWidth: 1,
        padding: 8,
        marginBottom: 10,
    },
});

export default Add;