<script setup>
import ImageSmall from "./page/ImageSmall.vue";
import Heading from "./page/Heading.vue";
import Text from "./page/Text.vue";

const props = defineProps({
  name: {
    type: String,
    default: "Category",
  },
  value: {
    type: String,
    default: "Lorem Ipsum",
  },
  photos: {
    type: Array,
    default: () => [],
  },
  photoPositionRight: {
    type: Boolean,
    default: true,
  },
});
</script>

<template>
  <div class="category">
    <Heading as="h4" class="category--name">
      {{ name }}
    </Heading>
    <div class="category--content" :class="{ 'category--content-reverse': !photoPositionRight }">
      <ImageSmall v-if="! photoPositionRight && photos.length > 0" :images="photos" class="category--content--image" />
      <Text class="category--content--text">
        {{ value }}
      </Text>
      <ImageSmall v-if="photoPositionRight && photos.length > 0" :images="photos" class="category--content--image" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.category {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  box-shadow: 0 0 10px $shadowColor;
  padding: 1rem;
  margin: 1.5rem 0;
  gap: 1rem;

  &--name {
    color: $primaryColor;
  }

  

  &--content {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 2rem;
    max-width: 100%;

    @media (max-width: $mobileTreshold) {
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    &-reverse {
      justify-content: start;
    }

    &--text {
      word-wrap: break-word;
      white-space: pre-wrap;
      line-height: 1.2;
    }

    &--image {
      max-width: 20%;

      @media (max-width: $mobileTreshold) {
        max-width: 50%;
      }
    }
  }
}
</style>
