<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/demo" />
        </ion-buttons>
        <ion-title>Lists & Cards</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-refresher slot="fixed" @ion-refresh="refresh">
        <ion-refresher-content />
      </ion-refresher>

      <ion-card>
        <ion-card-header>
          <ion-card-subtitle>Card subtitle</ion-card-subtitle>
          <ion-card-title>Card title</ion-card-title>
        </ion-card-header>
        <ion-card-content>Cards group related content. Pull down on this page to reset it.</ion-card-content>
        <ion-button fill="clear">Action</ion-button>
      </ion-card>

      <ion-list-header><ion-label>Accordion</ion-label></ion-list-header>
      <ion-accordion-group value="first">
        <ion-accordion value="first">
          <ion-item slot="header" color="light"><ion-label>First section</ion-label></ion-item>
          <div slot="content" class="ion-padding">Only one section is open at a time.</div>
        </ion-accordion>
        <ion-accordion value="second">
          <ion-item slot="header" color="light"><ion-label>Second section</ion-label></ion-item>
          <div slot="content" class="ion-padding">Content of the second section.</div>
        </ion-accordion>
      </ion-accordion-group>

      <ion-list>
        <ion-list-header><ion-label>Swipe left for actions</ion-label></ion-list-header>
        <ion-item-sliding v-for="person in people" :key="person">
          <ion-item>
            <ion-avatar slot="start" class="avatar" aria-hidden="true">{{ person[0] }}</ion-avatar>
            <ion-label>
              <h3>{{ person }}</h3>
              <p>Avatar, label and note</p>
            </ion-label>
            <ion-note slot="end">Now</ion-note>
          </ion-item>
          <ion-item-options side="end">
            <ion-item-option color="danger" @click="removePerson(person)">
              <ion-icon slot="icon-only" :icon="trash" :aria-label="`Delete ${person}`" />
            </ion-item-option>
          </ion-item-options>
        </ion-item-sliding>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>Drag to reorder</ion-label></ion-list-header>
        <ion-reorder-group :disabled="false" @ion-reorder-end="reorder">
          <ion-item v-for="task in tasks" :key="task">
            <ion-label>{{ task }}</ion-label>
            <ion-reorder slot="end" />
          </ion-item>
        </ion-reorder-group>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>Infinite scroll</ion-label></ion-list-header>
        <ion-item v-for="n in rowCount" :key="n">
          <ion-label>Row {{ n }}</ion-label>
        </ion-item>
      </ion-list>
      <ion-infinite-scroll :disabled="rowCount >= MAX_ROWS" @ion-infinite="loadMore">
        <ion-infinite-scroll-content loading-text="Loading more rows" />
      </ion-infinite-scroll>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonAccordion,
  IonAccordionGroup,
  IonAvatar,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonReorder,
  IonReorderGroup,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import type { InfiniteScrollCustomEvent, RefresherCustomEvent, ReorderEndCustomEvent } from '@ionic/vue';
import { trash } from 'ionicons/icons';
import { ref } from 'vue';

const PAGE_SIZE = 15;
const MAX_ROWS = 60;
const initialPeople = ['Ada', 'Grace', 'Linus'];
const initialTasks = ['Design', 'Build', 'Test', 'Ship'];

const people = ref([...initialPeople]);
const tasks = ref([...initialTasks]);
const rowCount = ref(PAGE_SIZE);

// Simulates a network request.
const wait = () => new Promise((resolve) => setTimeout(resolve, 700));

const removePerson = (person: string) => {
  people.value = people.value.filter((other) => other !== person);
};

const reorder = (event: ReorderEndCustomEvent) => {
  // Passing the array returns it in the new order, letting Vue own the DOM update.
  tasks.value = event.detail.complete(tasks.value);
};

const loadMore = async (event: InfiniteScrollCustomEvent) => {
  await wait();
  rowCount.value = Math.min(rowCount.value + PAGE_SIZE, MAX_ROWS);
  await event.target.complete();
};

const refresh = async (event: RefresherCustomEvent) => {
  await wait();
  people.value = [...initialPeople];
  tasks.value = [...initialTasks];
  rowCount.value = PAGE_SIZE;
  await event.target.complete();
};
</script>

<style scoped>
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ion-color-primary);
  color: var(--ion-color-primary-contrast);
}
</style>
