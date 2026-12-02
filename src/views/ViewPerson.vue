<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { getParents, getPersonById, getPersonCategories, getSpouses, getChildren } from "../../backend/server.js";
import Hero from "@/components/Hero.vue";
import PersonDetails from "../components/PersonDetails.vue";
import Section from "../components/page/Section.vue";
import Heading from "../components/page/Heading.vue";
import Category from "../components/Category.vue";

const route = useRoute();
const person_id = ref(route.params.person_id);
const query = ref(route.query || {});

const person = ref(null);
const parents = ref([]);
const spouses = ref([]);
const categories = ref([]);
const children = ref([]);

let photoPositionRight = true;

const togglePhotoPosition = () => {
  const before = photoPositionRight;
  photoPositionRight = !photoPositionRight;
  return before;
};

const fetchPerson = async (id) => {
  try {
    const res = await getPersonById(id);
    if (res) {
      person.value = res;
    } else {
      throw "Person with id " + id + " not found";
    }

    parents.value = await getParents(id); 

    spouses.value = await getSpouses(id);

    categories.value = await getPersonCategories(id);

    children.value = await getChildren(id);

  } catch (e) {
    console.error("Error fetching person: " + e);
  }
};

onMounted(() => {
  fetchPerson(person_id.value);
});

// Re-fetch if the route param changes
watch(
  () => route.params.person_id,
  (newId) => {
    person_id.value = newId;
    fetchPerson(newId);
    photoPositionRight = true;
  }
);
</script>

<template>
  <div v-if="person">
    <Hero :header="person.name + ' ' + person.surname" />
    <Section>
      <PersonDetails
        :person="person"
        :parents="parents"
        :spouses="spouses"
        :categories="categories"
        :children="children"
        :query="query"
      />
    </Section>
    <Section v-if="categories && categories.length">
      <Category
        v-for="category in categories"
        :key="category.category_id"
        :name="category.name"
        :value="category.text"
        :photoPositionRight="(category.photos && category.photos.length > 0) ? togglePhotoPosition() : photoPositionRight"
        :photos="category.photos"
      />
    </Section>
  </div>
  <div v-else>
    <Section> <Heading as="h1">Person not found</Heading> </Section>
  </div>
</template>
