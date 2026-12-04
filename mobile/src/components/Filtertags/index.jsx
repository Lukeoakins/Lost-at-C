import { Text, TextInput, View, FlatList, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { CheckBox } from 'react-native-web'

export default function Filtertags() {
    const [userPreference, setUserPreference] = useState(false)
    //     const userPreference = [
    //    { id: 1, tag: 'Wheelchair'},
    //    { id: 2, tag: 'Low Noise Level'}
    // ]

        // const userPreference = async(user.id) => {
        //     const data = await fetch()
        // }
    const toggleCheckbox = (id) => {

        const newData = data.map((item) => {
        if (item.id === id) {
        item.checked = !item.checked;
        }
        return item;

        });

    setAddFilter(newData);
    };



    return (
        <View>
            <FlatList 
                data={filter}
                renderItem={({ item }) => (
                <TouchableOpacity onPress={() => toggleCheckbox(item.id)}>
                    <Text>
                        {item.checked ? '-' : '+'} {item.tag}
                    </Text>
                    </TouchableOpacity>
                )}
            />
        </View>

    )
  
}