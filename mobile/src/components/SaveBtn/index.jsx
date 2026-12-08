import React, { useState } from 'react'
import { Pressable, Text } from 'react-native'
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function SaveBtn() {

    const [saveEvent, setSaveEvent] = useState(false)

    //handling the save and not save button 
    const handleSave = () => {
        setSaveEvent(saveEvent => !saveEvent)
    }

  return (
    <Pressable 
      onPress={handleSave}
    >
        <Ionicons
          name={saveEvent ? 'heart' : 'heart-outline'}
        />
    </Pressable>
  )
}
