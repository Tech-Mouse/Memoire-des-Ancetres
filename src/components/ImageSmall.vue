<script setup>
import { ref, } from "vue";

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
    <div v-if="images.length > 1" class="image-small--arrow-left" @click="prevIndex()">
        <
    </div>
    <img v-if="images.length > 0" :src="images[index].photo_code" :alt="images[index].photo_alt || 'Image'" class="image-small--image" @click="makeLarger(images[index])"/>
    <div v-if="images.length > 1" class="image-small--arrow-right" @click="nextIndex()">
        >
    </div>
  </div>
</template>

<style lang="scss" scoped>

.image-small {

    display: flex;
    align-items: center;
    gap: 0.5rem;

    &--arrow-left {
        font-size: 1.5rem;
        user-select: none;
        -moz-user-select: none;
        -khtml-user-select: none;
        -webkit-user-select: none;
        -o-user-select: none;
        cursor: pointer;
        color: $primaryColor;

    }

    &--arrow-right {
        font-size: 1.5rem;
        user-select: none;
        -moz-user-select: none;
        -khtml-user-select: none;
        -webkit-user-select: none;
        -o-user-select: none;
        cursor: pointer;
        color: $primaryColor;
    }

    &--image {
        object-fit: cover;
        cursor: pointer;
        max-width: 80%;
    }
}

</style>