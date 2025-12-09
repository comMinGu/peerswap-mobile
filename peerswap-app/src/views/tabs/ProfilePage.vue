<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Profile</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-item lines="none">
        <ion-avatar slot="start">
          <img src="https://via.placeholder.com/100">
        </ion-avatar>
        <ion-label>
          <h2>Your Name</h2>
          <p>email@example.com</p>
        </ion-label>
      </ion-item>

      <ion-button expand="full" class="ion-margin" @click="editProfile">
        Edit Profile
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonLabel, IonAvatar, IonButton
} from '@ionic/vue'

const router = useRouter()
const editProfile = () => router.push('/edit-profile')
</script>
