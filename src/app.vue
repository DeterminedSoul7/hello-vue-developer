<script setup>
import {ref} from 'vue';
import DeveloperRegistration from "./greetings/presentation/components/developer-registration.vue";
import {Developer} from "./greetings/domain/model/developer.entity.js";
import DeveloperCountShow from "./greetings/presentation/components/developer-count-show.vue";

const firstName = ref('');
const lastName = ref('');
const developerCount = ref(0);
const hasRegistered = ref(false);

function updateRegisteredDeveloperInfo(developer) {
  firstName.value = developer.firstName;
  lastName.value = developer.lastName;
  hasRegistered.value = true;
  console.log('Developer registered:', developer);
  // TODO: Update Developer count
}

function resetRegisteredDeveloperInfo() {
  firstName.value = '';
  lastName.value = '';
  hasRegistered.value = false;
  console.log('Registration deferred');
}

function updateDeveloperCount(developer){
  const dev = new Developer(developer.firstName, developer.lastName);
  if (dev.fullName !== 'Unknown') developerCount.value++;
}
</script>

<template>
<h1>Hello Vue developer Application</h1>
  <developer-registration
      @developer-registered="updateRegisteredDeveloperInfo"
      @registration-deferred="resetRegisteredDeveloperInfo"
    />
  <developer-count-show :developer-count="developerCount"/>
</template>
