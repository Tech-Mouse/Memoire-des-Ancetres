<script setup>
import { ref, } from "vue";
import Text from "./Text.vue";
import ImageDots from "./ImageDots.vue";

const props = defineProps({
  images: {
    type: Array,
    default: () => [],
  },
});

const index = ref(0)

const nextIndex = () => {
  if (index.value < props.images.length - 1) {
    index.value++;
  }
};

const prevIndex = () => {
  if (index.value > 0) {
    index.value--;
  }
};

const makeLarger = (image) => {
    window.open(image.photo_code, "_blank");
};

</script>


<template>
  <div class="image-small">
    <div v-if="images.length > 1" class="image-small--arrow" @click="prevIndex()" :class="{ 'disabled': index === 0 }">
        <
    </div>
    <div class="image-small--image-container">
      <Transition name="fade" mode="out-in">
        <img v-if="images.length > 0" :key="index" :src="images[index].photo_code" :alt="images[index].photo_alt || 'Image'" class="image-small--image-container--image" @click="makeLarger(images[index])" />
      </Transition>
      
      <Text class="image-small--image-container--text">{{ images[index].photo_alt || 'Image' }}</Text>
      <ImageDots v-if="images.length > 1" :left="index" :right="images.length - index - 1" />
    </div>
    <div v-if="images.length > 1" class="image-small--arrow" @click="nextIndex()" :class="{ 'disabled': index === images.length - 1 }">
        >
    </div>
  </div>
</template>

<style lang="scss" scoped>

.image-small {

    display: flex;
    align-items: center;
    gap: 0.5rem;

    &--arrow {
        font-size: 1.5rem;
        user-select: none;
        -moz-user-select: none;
        -khtml-user-select: none;
        -webkit-user-select: none;
        -o-user-select: none;
        cursor: pointer;
        color: $secondaryColor;
        text-shadow: 0 2px 4px $shadowColor;
    }

    &--image-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 0.2rem;

        &--text {
            font-size: 0.8rem;
            text-align: center;
        }

        &--image {
            object-fit: cover;
            cursor: pointer;
            max-width: 100%;
            user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            -webkit-user-select: none;
            -o-user-select: none;
        }
    }
}

.disabled {
    color: $shadowColor;
    opacity: 0;
    pointer-events: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease-in-out, transform 0.3s ease-in-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

</style>