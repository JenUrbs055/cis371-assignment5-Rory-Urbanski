<template>
  <div>
    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />
    <ul>
      <li>
        <template v-for="temp in beverageStore.temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="beverageStore.currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="b in beverageStore.bases" :key="b.id">
          <label>
            <input
              type="radio"
              name="bases"
              :id="`r${b.id}`"
              :value="b"
              v-model="beverageStore.currentBase"
            />
            {{ b.name }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="s in beverageStore.syrups" :key="s.id">
          <label>
            <input
              type="radio"
              name="syrups"
              :id="`r${s.id}`"
              :value="s"
              v-model="beverageStore.currentSyrup"
            />
            {{ s.name }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="c in beverageStore.creamers" :key="c.id">
          <label>
            <input
              type="radio"
              name="creamers"
              :id="`r${c.id}`"
              :value="c"
              v-model="beverageStore.currentCreamer"
            />
            {{ c.name }}
          </label>
        </template>
      </li>
    </ul>
    <div class="auth-row">
      <template v-if="beverageStore.currentUser == null">
        <button @click="withGoogle()">Sign in with Google</button>
      </template>
      <template v-if="beverageStore.currentUser != null">
        <span style="margin-right: 8px;"> Signed in as {{beverageStore.currentUser.displayName}}</span>
        <button @click="resetUI()">Sign Out</button>
      </template>
    </div>
    <input type="text" placeholder="Beverage Name" v-model="beverageStore.currentName" />
    <button id="bevButton" disabled @click="beverageStore.makeBeverage(
      beverageStore.currentName, 
      beverageStore.currentTemp,
      beverageStore.currentBase!, 
      beverageStore.currentCreamer!,
      beverageStore.currentSyrup!
      )">🍺 Make Beverage</button>
    <p id="missin">Please sign in to save your beverage</p>
  </div>
  <div id="beverage-container" style="margin-top: 20px">
    <span id="errors"></span>
    <ul>
      <li>
        <template v-for="recipe in beverageStore.beverages" :key="recipe.id">
          <label>
            <input type="radio" name="custom" :id="recipe.id" :value="recipe" @change="beverageStore.showBeverage(recipe)"/>
            {{ recipe.name }}
          </label>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";
import {getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
const auth = getAuth();
const provider = new GoogleAuthProvider();
const beverageStore = useBeverageStore();
beverageStore.init();


function withGoogle() {
  signInWithPopup(auth, provider).then((result) => {
    beverageStore.setUser(result.user); 
  }).catch((err:any) => {
    console.error("Problem with login process", err);
    return;
  })
  const btn = document.getElementById('bevButton') as HTMLButtonElement;
  btn.disabled = false;
  const clue = document.getElementById('missin') as HTMLBodyElement;
  clue.hidden = true;
}

function resetUI(){
  beverageStore.setUser(null);
  const btn = document.getElementById('bevButton') as HTMLButtonElement;
  btn.disabled = true;
  const clue = document.getElementById('missin') as HTMLBodyElement;
  clue.hidden = false;
}
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}
ul {
  list-style: none;
}
</style>
