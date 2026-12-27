<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/demo" />
        </ion-buttons>
        <ion-title>Buttons & Indicators</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h2>Button colors</h2>
      <ion-button v-for="color in colors" :key="color" :color="color" size="small">{{ color }}</ion-button>

      <h2>Button styles</h2>
      <ion-button>Solid</ion-button>
      <ion-button fill="outline">Outline</ion-button>
      <ion-button fill="clear">Clear</ion-button>
      <ion-button shape="round">Round</ion-button>
      <ion-button disabled>Disabled</ion-button>
      <ion-button expand="block">
        <ion-icon slot="start" :icon="star" aria-hidden="true" />
        Block with icon
      </ion-button>

      <h2>Chips</h2>
      <ion-chip>Default</ion-chip>
      <ion-chip color="primary">
        <ion-icon :icon="heart" aria-hidden="true" />
        <ion-label>With icon</ion-label>
      </ion-chip>
      <ion-chip v-if="showChip" color="danger" :outline="true" @click="showChip = false">
        <ion-label>Tap to remove</ion-label>
        <ion-icon :icon="closeCircle" aria-hidden="true" />
      </ion-chip>

      <h2>Badges</h2>
      <div class="row">
        <ion-badge>12</ion-badge>
        <ion-badge color="success">New</ion-badge>
        <ion-badge color="warning">Beta</ion-badge>
        <ion-badge color="danger">99+</ion-badge>
      </div>

      <h2>Spinners</h2>
      <div class="row">
        <ion-spinner v-for="name in spinners" :key="name" :name="name" />
      </div>

      <h2>Progress bar</h2>
      <ion-progress-bar :value="progress" aria-label="Progress" />
      <ion-button size="small" fill="outline" @click="progress = progress >= 1 ? 0 : progress + 0.25">
        Advance
      </ion-button>
      <ion-progress-bar type="indeterminate" color="secondary" aria-label="Loading" />

      <h2>Skeleton text</h2>
      <ion-skeleton-text :animated="true" style="width: 80%" />
      <ion-skeleton-text :animated="true" style="width: 60%" />

      <!-- Leaves room to scroll the content clear of the FAB. -->
      <div class="fab-spacer" />

      <ion-fab slot="fixed" vertical="bottom" horizontal="end">
        <ion-fab-button aria-label="Actions">
          <ion-icon :icon="add" aria-hidden="true" />
        </ion-fab-button>
        <ion-fab-list side="top">
          <ion-fab-button aria-label="Favorite"><ion-icon :icon="heart" aria-hidden="true" /></ion-fab-button>
          <ion-fab-button aria-label="Star"><ion-icon :icon="star" aria-hidden="true" /></ion-fab-button>
        </ion-fab-list>
      </ion-fab>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton,
  IonBadge,
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonFab,
  IonFabButton,
  IonFabList,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonProgressBar,
  IonSkeletonText,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { add, closeCircle, heart, star } from 'ionicons/icons';
import { ref } from 'vue';

const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'medium', 'dark'];
const spinners = ['lines', 'bubbles', 'circles', 'crescent', 'dots'] as const;

const showChip = ref(true);
const progress = ref(0.25);
</script>

<style scoped>
ion-progress-bar {
  margin: 12px 0;
}

h2 {
  margin-top: 24px;
}

.row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.fab-spacer {
  height: 80px;
}
</style>
