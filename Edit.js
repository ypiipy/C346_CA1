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

const Edit = ({navigation, route}) => {
    const [task, setTask] = useState(route.params.key);
    const [done, setDone] = useState(route.params.done);

    let statusText = 'Not done';
    let buttonText = 'Mark as Done';

    if (done === true) {
        statusText = 'Done';
        buttonText = 'Mark as Not Done';
    }

    return (
        <View style={styles.parent}>
            <Text style={styles.label}>Task:</Text>

            <TextInput
                style={styles.input}
                value={task}
                onChangeText={(value) => setTask(value)}
            />

            <Text style={styles.label}>
                Status: {statusText}
            </Text>

            <Button
                title={buttonText}
                onPress={() => setDone(!done)}
            />

            <View style={styles.buttonRow}>
                <View style={styles.button}>
                    <Button
                        title="Save"
                        onPress={() => {
                            if (task === '') {
                                Alert.alert('Please enter a task.');
                            } else {
                                datasource[route.params.index] = {
                                    key: task,
                                    done: done,
                                };
                                navigation.navigate('Home');
                            }
                        }}
                    />
                </View>

                <View style={styles.button}>
                    <Button
                        title="Delete"
                        onPress={() => {
                            Alert.alert(
                                'Delete Task',
                                'Are you sure?',
                                [
                                    {text: 'No', style: 'cancel'},
                                    {
                                        text: 'Yes',
                                        onPress: () => {
                                            datasource.splice(
                                                route.params.index,
                                                1
                                            );
                                            navigation.navigate('Home');
                                        },
                                    },
                                ]
                            );
                        }}
                    />
                </View>
            </View>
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
        marginVertical: 5,
    },

    input: {
        borderWidth: 1,
        padding: 8,
        marginBottom: 10,
    },

    buttonRow: {
        flexDirection: 'row',
        marginTop: 15,
    },

    button: {
        flex: 1,
        marginHorizontal: 5,
    },
});

export default Edit;