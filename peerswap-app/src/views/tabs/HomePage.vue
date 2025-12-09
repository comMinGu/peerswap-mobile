<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>PeerSwap</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-searchbar placeholder="Search items..." />

      <div class="ion-padding" v-if="loading">
        Loading items...
      </div>
      <div class="ion-padding" v-else-if="error">
        {{ error }}
      </div>

      <ion-grid v-else>
        <ion-row>
          <ion-col
            size="6"
            v-for="item in items"
            :key="item.id"
          >
            <ion-card @click="openItem(item.id)">
              <ion-img :src="item.imageUrl || 'https://via.placeholder.com/300'" />
              <ion-card-header>
                <ion-card-title>{{ item.title || 'Untitled' }}</ion-card-title>
              </ion-card-header>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonImg,
  IonSearchbar,
} from '@ionic/vue'

import { db } from '../../firebase'   // ⚠️ 위치: HomePage.vue 기준으로 ../../firebase
import { collection, getDocs } from 'firebase/firestore'

const router = useRouter()

const items = ref([])
const loading = ref(true)
const error = ref('')

const openItem = (id) => {
  router.push(`/item/${id}`)
}

onMounted(async () => {
  try {
    const snap = await getDocs(collection(db, 'items')) 
    items.value = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
  } catch (e) {
    console.error(e)
    error.value = 'Failed to load items.'
  } finally {
    loading.value = false
  }
})
</script>
