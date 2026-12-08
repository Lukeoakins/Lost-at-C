import { Button, Text, TextInput, View, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

export default function SearchForm({handleSearch}) {
    const [inputValue, setInputValue] = useState("")
        function handleInput(e) {
        const newInput= e.target.value
        setInputValue(newInput)
    }

    function handleSubmit(e) {
        e.preventDefault()
        handleSearch(inputValue)
        setInputValue('')
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <TextInput
                    style={styles.input}
                    onChange={handleInput} 
                    value={inputValue}  
                    placeholder='Search for activities'
                />
                <Button 
                    title='Submit'
                    onPress={handleSubmit}
                />

            </SafeAreaView>
        </SafeAreaProvider>
    )
  
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  
});