<script setup>
import { useRoute } from "vue-router";
import { ref, watch } from "vue";

import Link from "./page/Link.vue";
import Heading from "./page/Heading.vue";

const route = useRoute();

const query = ref(route.query.family || "hautier");

watch(
  () => route.query,
  (newQuery) => {
    if (query.value !== "hautier" && ! newQuery.family) return;
    query.value = newQuery.family || "hautier";
  }
);

</script>

<template>
  <nav class="navbar">
    <Link :href="`/${query}`" class="navbar--logo">
      <Heading as="h1" innerClass="navbar--logo--house">⌂</Heading>
    </Link>
  </nav>
</template>

<style lang="scss" scoped>
.navbar {
  display: flex;
  align-items: center;
  padding: 2rem 0 2.5rem;
  position: relative;
  transition: justify-content 0.5s ease-in-out;
  background: $primaryColor;
  z-index: 10;

  &--logo {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    transition: left 0.4s ease-in-out, transform 0.4s ease-in-out;

    &--house {
      color: $lightText;
      text-shadow: 1px 1px 4px black;
      margin-left: 0;

      &:hover {
        color: $tertiaryColor;
        cursor: pointer;
      }
    }
  }
}
</style>
