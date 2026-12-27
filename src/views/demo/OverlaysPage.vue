<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/demo" />
        </ion-buttons>
        <ion-title>Overlays</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-list>
        <ion-list-header><ion-label>Dialogs</ion-label></ion-list-header>
        <ion-item :button="true" @click="showAlert"><ion-label>Alert</ion-label></ion-item>
        <ion-item :button="true" @click="showActionSheet"><ion-label>Action sheet</ion-label></ion-item>
        <ion-item :button="true" @click="modalOpen = true"><ion-label>Modal</ion-label></ion-item>
        <ion-item :button="true" @click="sheetOpen = true"><ion-label>Sheet modal</ion-label></ion-item>
        <ion-item :button="true" @click="showPopover"><ion-label>Popover</ion-label></ion-item>
      </ion-list>
      <ion-list>
        <ion-list-header><ion-label>Feedback</ion-label></ion-list-header>
        <ion-item :button="true" @click="showToast('Hello from a toast')"><ion-label>Toast</ion-label></ion-item>
        <ion-item :button="true" @click="showLoading"><ion-label>Loading</ion-label></ion-item>
      </ion-list>

      <ion-modal :is-open="modalOpen" @did-dismiss="modalOpen = false">
        <ion-header>
          <ion-toolbar>
            <ion-title>Modal</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="modalOpen = false">Close</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="ion-padding">
          <p>A modal covers the page until it is dismissed.</p>
        </ion-content>
      </ion-modal>

      <ion-modal
        :is-open="sheetOpen"
        :initial-breakpoint="0.4"
        :breakpoints="[0, 0.4, 0.8]"
        @did-dismiss="sheetOpen = false"
      >
        <ion-content class="ion-padding">
          <h2>Sheet modal</h2>
          <p>Drag the handle up to expand, or down to dismiss.</p>
        </ion-content>
      </ion-modal>

      <ion-popover
        :is-open="popoverOpen"
        :event="popoverEvent"
        :dismiss-on-select="true"
        @did-dismiss="popoverOpen = false"
      >
        <ion-content>
          <ion-list lines="none">
            <ion-item :button="true" :detail="false"><ion-label>Edit</ion-label></ion-item>
            <ion-item :button="true" :detail="false"><ion-label>Share</ion-label></ion-item>
          </ion-list>
        </ion-content>
      </ion-popover>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonModal,
  IonPage,
  IonPopover,
  IonTitle,
  IonToolbar,
  actionSheetController,
  alertController,
  loadingController,
  toastController,
} from '@ionic/vue';
import { ref } from 'vue';

const modalOpen = ref(false);
const sheetOpen = ref(false);
const popoverOpen = ref(false);
const popoverEvent = ref<Event>();

const showPopover = (event: Event) => {
  popoverEvent.value = event;
  popoverOpen.value = true;
};

const showToast = async (message: string) => {
  const toast = await toastController.create({ message, duration: 2000 });
  await toast.present();
};

const showAlert = async () => {
  const alert = await alertController.create({
    header: 'Delete item?',
    message: 'This is only a demo. Nothing will be deleted.',
    buttons: [
      { text: 'Cancel', role: 'cancel' },
      { text: 'Delete', role: 'destructive' },
    ],
  });
  await alert.present();
  const { role } = await alert.onDidDismiss();
  await showToast(`Alert closed: ${role}`);
};

const showActionSheet = async () => {
  const sheet = await actionSheetController.create({
    header: 'Actions',
    buttons: [{ text: 'Share' }, { text: 'Delete', role: 'destructive' }, { text: 'Cancel', role: 'cancel' }],
  });
  await sheet.present();
};

const showLoading = async () => {
  const loading = await loadingController.create({ message: 'Please wait...', duration: 1500 });
  await loading.present();
};
</script>
