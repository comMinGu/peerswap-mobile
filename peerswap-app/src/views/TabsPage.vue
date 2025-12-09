<template>
  <ion-tabs>
    <ion-router-outlet />

    <ion-tab-bar slot="bottom">
      <ion-tab-button tab="home" href="/tabs/home">
        <ion-icon name="home-outline" />
        <ion-label>Home</ion-label>
      </ion-tab-button>

      <ion-tab-button tab="upload" href="/tabs/upload">
        <ion-icon name="add-circle-outline" />
        <ion-label>Upload</ion-label>
      </ion-tab-button>

      <ion-tab-button tab="chat" href="/tabs/chat">
        <ion-icon name="chatbubble-ellipses-outline" />
        <ion-label>Chat</ion-label>
      </ion-tab-button>

      <ion-tab-button tab="profile" href="/tabs/profile">
        <ion-icon name="person-outline" />
        <ion-label>Profile</ion-label>
      </ion-tab-button>
    </ion-tab-bar>
  </ion-tabs>
</template>

<script setup>
import {
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/vue'
</script>
