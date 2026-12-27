<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/demo" />
        </ion-buttons>
        <ion-title>Form Inputs</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-list>
        <ion-list-header><ion-label>Text</ion-label></ion-list-header>
        <ion-item>
          <ion-input
            v-model="name"
            label="Name"
            label-placement="floating"
            placeholder="Jane Doe"
            :counter="true"
            :maxlength="30"
          />
        </ion-item>
        <ion-item>
          <ion-input v-model="password" type="password" label="Password" label-placement="floating">
            <ion-input-password-toggle slot="end" />
          </ion-input>
        </ion-item>
        <ion-item>
          <ion-textarea v-model="notes" label="Notes" label-placement="floating" :auto-grow="true" />
        </ion-item>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>One-time code</ion-label></ion-list-header>
        <ion-input-otp v-model="code" :length="4" aria-label="One-time code">Code: {{ code || 'none' }}</ion-input-otp>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>Search</ion-label></ion-list-header>
        <ion-searchbar v-model="query" placeholder="Filter fruits" />
        <ion-item v-for="fruit in filteredFruits" :key="fruit">
          <ion-label>{{ fruit }}</ion-label>
        </ion-item>
        <ion-item v-if="!filteredFruits.length">
          <ion-label color="medium">No matches</ion-label>
        </ion-item>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>Selection</ion-label></ion-list-header>
        <ion-item>
          <ion-select v-model="favorite" label="Favorite fruit" interface="popover">
            <ion-select-option v-for="fruit in fruits" :key="fruit" :value="fruit">{{ fruit }}</ion-select-option>
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-checkbox v-model="agreed">I agree</ion-checkbox>
        </ion-item>
        <ion-item>
          <ion-toggle v-model="notifications">Notifications</ion-toggle>
        </ion-item>
        <ion-radio-group v-model="size">
          <ion-item v-for="option in sizes" :key="option">
            <ion-radio :value="option">{{ option }}</ion-radio>
          </ion-item>
        </ion-radio-group>
      </ion-list>

      <ion-list>
        <ion-list-header><ion-label>Range and date</ion-label></ion-list-header>
        <ion-item>
          <ion-range v-model="volume" :label="`Volume: ${volume}`" label-placement="stacked" :pin="true">
            <ion-icon slot="start" :icon="volumeLow" aria-hidden="true" />
            <ion-icon slot="end" :icon="volumeHigh" aria-hidden="true" />
          </ion-range>
        </ion-item>
        <ion-item>
          <ion-label>Date</ion-label>
          <ion-datetime-button slot="end" datetime="demo-datetime" />
        </ion-item>
      </ion-list>

      <ion-modal :keep-contents-mounted="true">
        <ion-datetime id="demo-datetime" v-model="date" :show-default-buttons="true" />
      </ion-modal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton,
  IonButtons,
  IonCheckbox,
  IonContent,
  IonDatetime,
  IonDatetimeButton,
  IonHeader,
  IonIcon,
  IonInput,
  IonInputOtp,
  IonInputPasswordToggle,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonModal,
  IonPage,
  IonRadio,
  IonRadioGroup,
  IonRange,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/vue';
import { volumeHigh, volumeLow } from 'ionicons/icons';
import { computed, ref } from 'vue';

const fruits = ['Apple', 'Banana', 'Cherry', 'Mango'];
const sizes = ['Small', 'Medium', 'Large'];

const name = ref('');
const password = ref('');
const notes = ref('');
const code = ref('');
const query = ref('');
const favorite = ref('Apple');
const agreed = ref(false);
const notifications = ref(true);
const size = ref('Medium');
const volume = ref(40);
const date = ref('2027-01-01T09:00:00');

const filteredFruits = computed(() =>
  fruits.filter((fruit) => fruit.toLowerCase().includes((query.value ?? '').trim().toLowerCase())),
);
</script>
