<script setup>

const props = defineProps({
    left: {
        type: Number,
        default: 0
    },
    right: {
        type: Number,
        default: 0
    }
});

const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
};

const sizeDot = (count) => {
    if (count === 0) {
        return 0;
    }
    return clamp(5 + count * 2, 5, 15);
};

</script>


<template>
<div class="image-dots">
    <div class="image-dots--container">
        <span class="image-dots--left" :style="{width: sizeDot(props.left) + 'px', height: sizeDot(props.left) + 'px'}"></span>
    </div>
    <div class="image-dots--container">
        <span class="image-dots--middle"></span>
    </div>
    <div class="image-dots--container">
        <span class="image-dots--right" :style="{width: sizeDot(props.right) + 'px', height: sizeDot(props.right) + 'px'}"></span>
    </div>
    
</div>
</template>


<style lang="scss" scoped>

.image-dots {
    display: flex;
    align-items: center;

    &--container {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 15px;
        height: 15px;
    }

    &--left, &--middle, &--right {
        border-radius: 50%;
        transition: all 0.2s ease-in-out;
    }

    &--left {
        background-color: $tertiaryColor;
    }

    &--middle {
        width: 10px;
        height: 10px;
        background-color: $primaryColor;
    }

    &--right {
        background-color: $tertiaryColor;
    }
}
</style>