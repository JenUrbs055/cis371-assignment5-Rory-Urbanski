import { defineStore } from "pinia";
import {
  BaseBeverageType,
  CreamerType,
  SyrupType,
  BeverageType,
} from "../types/beverage";
import tempretures from "../data/tempretures.json";
import db from "../firebase.ts";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  QuerySnapshot,
  QueryDocumentSnapshot,
  onSnapshot,
  query,
  where,
  Unsubscribe
} from "firebase/firestore";
import { User } from "firebase/auth";

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
    bases: [] as BaseBeverageType[],
    currentBase: null as BaseBeverageType | null,
    syrups: [] as SyrupType[],
    currentSyrup: null as SyrupType | null,
    creamers: [] as CreamerType[],
    currentCreamer: null as CreamerType | null,
    beverages: [] as BeverageType[],
    currentBeverage: null as BeverageType | null,
    currentName: "",
    currentUser: null as User | null,
    unsubscribe: null as Unsubscribe | null,
  }),

  actions: {
    async init() {
      try {
        const creamList = collection(db, "creamers");
        const qs: QuerySnapshot = await getDocs(creamList);
        qs.forEach((qd:QueryDocumentSnapshot) => {
          this.creamers.push(qd.data() as CreamerType)
        });
        const baseList = collection(db, "bases");
        const qa: QuerySnapshot = await getDocs(baseList);
        qa.forEach((qb:QueryDocumentSnapshot) => {
          this.bases.push(qb.data() as BaseBeverageType)
        });
        const syrupList = collection(db, "syrups");
        const qc: QuerySnapshot = await getDocs(syrupList);
        qc.forEach((qe:QueryDocumentSnapshot) => {
          this.syrups.push(qe.data() as SyrupType)
        });
        this.currentBase = this.bases[1];
        this.currentCreamer = this.creamers[1];
        this.currentSyrup = this.syrups[1];
      } catch (error) {
        console.error("firestore error:", error);
      }
    },
    makeBeverage(newName: string, newTemp: string, newBase: BaseBeverageType, newCream: CreamerType, newSyrup: SyrupType) {
      const errorSpan = document.getElementById("errors") as HTMLSpanElement
      if (this.currentUser != null){
        if (newName.trim() === "" || newBase == null || newCream == null || newTemp == null || newSyrup == null){
          errorSpan.textContent = "Please complete all beverage options and the name before making a beverage."
          return;
        }
        const newBev: BeverageType = {
          id: `${newBase.id}-${newSyrup.id}-${newCream.id}`,
          uid: this.currentUser.uid,
          name: newName,
          temp: newTemp,
          base: newBase,
          creamer: newCream,
          syrup: newSyrup,
        }

        setDoc(doc(collection(db, "beverages")), newBev);
        errorSpan.textContent = `Beverage ${newBev.name} made sucessfully!`;
        setTimeout(() => {
          if (errorSpan) {
            errorSpan.style.display = 'none';
          }
        }, 6000);
      } else {
        errorSpan.textContent = "No user logged in, please sign in first.";
      }
    },

    setUser(user: User | null) {
      if(this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }

      this.currentUser = user
      this.beverages = [];
      this.currentBeverage = null;

      if (user != null) {
        const bevQuery = query(
          collection(db, "beverages"),
          where("uid", "==", user.uid)
        );
        this.unsubscribe = onSnapshot(bevQuery, (qs: QuerySnapshot) => {
          const updatedBev: BeverageType[] = [];
          qs.forEach((qd:QueryDocumentSnapshot) => {
            updatedBev.push(qd.data() as BeverageType);
          });
          this.beverages = updatedBev;
        })
      }

      
    },

    showBeverage(curRecipe: BeverageType) {
      this.$patch((state) => {
        state.currentBase = curRecipe.base,
        state.currentCreamer = curRecipe.creamer,
        state.currentSyrup = curRecipe.syrup,
        state.currentTemp = curRecipe.temp
      });
    },
  },
});
