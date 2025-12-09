<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Item Detail</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="ion-padding" v-if="loading">
        Loading item...
      </div>

      <div class="ion-padding" v-else-if="error">
        {{ error }}
      </div>

      <div v-else>
        <ion-img :src="item.imageUrl || 'https://via.placeholder.com/600'" />

        <ion-card>
          <ion-card-header>
            <ion-card-title>{{ item.title || 'Untitled' }}</ion-card-title>
            <ion-card-subtitle>
              {{ item.price != null ? '$' + item.price : '' }}
            </ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <p>{{ item.description || 'No description available.' }}</p>
          </ion-card-content>
        </ion-card>

        <ion-button expand="full" class="ion-margin-top">
          Request to Rent
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonImg,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
} from '@ionic/vue'

import { db } from '../../firebase'
import { doc, getDoc } from 'firebase/firestore'

const route = useRoute()
const itemId = route.params.id

const item = ref({})
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const refDoc = doc(db, 'items', String(itemId))
    const snap = await getDoc(refDoc)

    if (!snap.exists()) {
      error.value = 'This item does not exist.'
      return
    }

    item.value = {
      id: snap.id,
      ...snap.data(),
    }
  } catch (e) {
    console.error(e)
    error.value = 'Failed to load item.'
  } finally {
    loading.value = false
  }
})
</script>
