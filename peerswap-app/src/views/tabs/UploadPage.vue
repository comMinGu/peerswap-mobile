<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Upload Item</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-item>
        <ion-label position="stacked">Title</ion-label>
        <ion-input v-model="title" placeholder="Calculator, Jacket, ..."></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Price</ion-label>
        <ion-input v-model.number="price" type="number" placeholder="5"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Description</ion-label>
        <ion-textarea
          v-model="description"
          placeholder="Short description for borrowers..."
        ></ion-textarea>
      </ion-item>

      <div class="ion-margin-top">
        <ion-button
          expand="full"
          :disabled="submitting || !title || price == null"
          @click="submit"
        >
          {{ submitting ? 'Uploading...' : 'Upload' }}
        </ion-button>
      </div>

      <div class="ion-margin-top" v-if="message">
        {{ message }}
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
} from '@ionic/vue'

import { db } from '../../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

const title = ref('')
const price = ref(null)
const description = ref('')
const submitting = ref(false)
const message = ref('')

const submit = async () => {
  if (!title.value || price.value == null) {
    message.value = 'Title and price are required.'
    return
  }

  submitting.value = true
  message.value = ''

  try {
    await addDoc(collection(db, 'items'), {
      title: title.value,
      price: price.value,
      description: description.value,
      imageUrl: '',
      createdAt: serverTimestamp(),
    })

    message.value = 'Item uploaded successfully.'
    title.value = ''
    price.value = null
    description.value = ''
  } catch (e) {
    console.error(e)
    message.value = 'Failed to upload item.'
  } finally {
    submitting.value = false
  }
}
</script>
