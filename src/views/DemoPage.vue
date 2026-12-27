<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home" />
        </ion-buttons>
        <ion-title>Demo</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-list>
        <ion-item v-for="link in links" :key="link.path" :router-link="link.path" :detail="true">
          <ion-icon slot="start" :icon="link.icon" color="primary" aria-hidden="true" />
          <ion-label>
            <h2>{{ link.title }}</h2>
            <p>{{ link.description }}</p>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { compassOutline, createOutline, layersOutline, listOutline, radioButtonOnOutline } from 'ionicons/icons';

const links = [
  {
    path: '/demo/buttons',
    title: 'Buttons & Indicators',
    description: 'Buttons, FAB, chips, badges, progress',
    icon: radioButtonOnOutline,
  },
  {
    path: '/demo/forms',
    title: 'Form Inputs',
    description: 'Text, select, toggles, range, date',
    icon: createOutline,
  },
  {
    path: '/demo/lists',
    title: 'Lists & Cards',
    description: 'Cards, accordion, swipe, reorder, scroll',
    icon: listOutline,
  },
  {
    path: '/demo/overlays',
    title: 'Overlays',
    description: 'Alert, action sheet, modal, popover, toast',
    icon: layersOutline,
  },
  {
    path: '/demo/navigation',
    title: 'Navigation & Layout',
    description: 'Segments, tabs, breadcrumbs, grid',
    icon: compassOutline,
  },
];
</script>
