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
        <ion-item>
          <ion-icon slot="start" :icon="phonePortraitOutline" color="primary" aria-hidden="true" />
          <ion-toggle :checked="usesSystemTheme" @ion-change="setUsesSystemTheme($event.detail.checked)">
            Use system theme
          </ion-toggle>
        </ion-item>
        <ion-item>
          <ion-icon slot="start" :icon="moonOutline" color="primary" aria-hidden="true" />
          <ion-toggle :checked="isDark" @ion-change="setDark($event.detail.checked)">Dark mode</ion-toggle>
        </ion-item>
        <ion-item>
          <ion-icon slot="start" :icon="colorPaletteOutline" color="primary" aria-hidden="true" />
          <ion-toggle :checked="isIos" @ion-change="setMode($event.detail.checked ? 'ios' : 'md')">
            iOS style (off: Material Design)
          </ion-toggle>
        </ion-item>
      </ion-list>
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
  IonToggle,
  IonToolbar,
  getMode,
} from '@ionic/vue';
import {
  colorPaletteOutline,
  compassOutline,
  createOutline,
  layersOutline,
  listOutline,
  moonOutline,
  phonePortraitOutline,
  radioButtonOnOutline,
} from 'ionicons/icons';

import { isDark, setDark, setMode, setUsesSystemTheme, usesSystemTheme } from '@/preferences';

const isIos = getMode() === 'ios';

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
