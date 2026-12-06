import React from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Button,
    StyleSheet,
} from 'react-native';
import {datasource} from './Data';

const Home = ({navigation}) => {
    const renderItem = ({item, index}) => {
        let marker = '[ ] ';

        if (item.done === true) {
            marker = '[Done] ';
        }

        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() =>
                    navigation.navigate('Edit', {
                        index: index,
                        key: item.key,
                        done: item.done,
                    })
                }
            >
                <Text style={styles.itemText}>
                    {marker}
                    {item.key}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.parent}>
            <Text style={styles.title}>Task List</Text>

            <Button
                title="Add Task"
                onPress={() => navigation.navigate('Add')}
            />

            <FlatList
                data={datasource}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.key + index}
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

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    item: {
        padding: 10,
        borderBottomWidth: 1,
    },

    itemText: {
        fontSize: 18,
    },
});

export default Home;