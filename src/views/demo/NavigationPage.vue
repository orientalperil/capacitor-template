<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/demo" />
        </ion-buttons>
        <ion-title>Navigation & Layout</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h2>Breadcrumbs</h2>
      <ion-breadcrumbs>
        <ion-breadcrumb router-link="/home" router-direction="back">Home</ion-breadcrumb>
        <ion-breadcrumb router-link="/demo" router-direction="back">Demo</ion-breadcrumb>
        <ion-breadcrumb>Navigation</ion-breadcrumb>
      </ion-breadcrumbs>

      <h2>Segment</h2>
      <ion-segment value="day">
        <ion-segment-button v-for="view in views" :key="view.id" :value="view.id" :content-id="`segment-${view.id}`">
          <ion-label>{{ view.label }}</ion-label>
        </ion-segment-button>
      </ion-segment>
      <ion-segment-view>
        <ion-segment-content v-for="view in views" :id="`segment-${view.id}`" :key="view.id" class="ion-padding">
          {{ view.label }} view. Swipe sideways to switch.
        </ion-segment-content>
      </ion-segment-view>

      <h2>Tabs</h2>
      <div class="tabs-frame">
        <ion-tabs>
          <ion-tab v-for="tab in tabs" :key="tab.id" :tab="tab.id">
            <div class="ion-padding">{{ tab.label }} tab content</div>
          </ion-tab>
          <ion-tab-bar slot="bottom">
            <ion-tab-button v-for="tab in tabs" :key="tab.id" :tab="tab.id">
              <ion-icon :icon="tab.icon" aria-hidden="true" />
              <ion-label>{{ tab.label }}</ion-label>
            </ion-tab-button>
          </ion-tab-bar>
        </ion-tabs>
      </div>

      <h2>Grid</h2>
      <ion-grid>
        <ion-row>
          <ion-col size="12"><div class="cell">12</div></ion-col>
          <ion-col size="6"><div class="cell">6</div></ion-col>
          <ion-col size="6"><div class="cell">6</div></ion-col>
          <ion-col size="4"><div class="cell">4</div></ion-col>
          <ion-col size="8"><div class="cell">8</div></ion-col>
        </ion-row>
      </ion-grid>
    </ion-content>
    <ion-footer>
      <ion-toolbar>
        <ion-title size="small">Footer toolbar</ion-title>
      </ion-toolbar>
    </ion-footer>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton,
  IonBreadcrumb,
  IonBreadcrumbs,
  IonButtons,
  IonCol,
  IonContent,
  IonFooter,
  IonGrid,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonRow,
  IonSegment,
  IonSegmentButton,
  IonSegmentContent,
  IonSegmentView,
  IonTab,
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { musicalNotes, person, search } from 'ionicons/icons';

const views = [
  { id: 'day', label: 'Day' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
];

const tabs = [
  { id: 'music', label: 'Music', icon: musicalNotes },
  { id: 'search', label: 'Search', icon: search },
  { id: 'profile', label: 'Profile', icon: person },
];
</script>

<style scoped>
/* ion-segment-view defaults to the full page height, which would push later sections away. */
ion-segment-view {
  height: auto;
}

/* ion-tabs fills its nearest positioned ancestor, so give it a bounded frame. */
.tabs-frame {
  position: relative;
  height: 180px;
  overflow: hidden;
  border: 1px solid var(--ion-color-medium);
  border-radius: 8px;
}

.cell {
  padding: 12px;
  text-align: center;
  border-radius: 4px;
  background: var(--ion-color-primary);
  color: var(--ion-color-primary-contrast);
}
</style>
