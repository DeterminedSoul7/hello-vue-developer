<script setup>
import {computed} from 'vue';
import {Developer} from "../../domain/model/developer.entity.js";
import DeveloperRegistration from "./developer-registration.vue";
const props = defineProps(['firstName', 'lastName'])

const greeting = computed(() => {
  if (!props.firstName?.trim() || !props.lastName?.trim())
    return 'Welcome Anonymous Developer';
  const developer = new Developer(props.firstName, props.lastName);
  return `Congrats ${developer.fullName}! Now you are a Vue Developer`;
});
</script>

<template>
<h1>Hello Vue Developer Application</h1>
  <developer-registration
      @developer-registered="updateRegisteredDeveloperInfo"
      @registration-deferred="resetRegisteredDeveloperInfo"
  />
</template>

<style scoped>

</style>