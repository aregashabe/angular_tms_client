import { inject } from "@angular/core";

import {
  signalStore,
  patchState,
  withMethods,
  withState
} from "@ngrx/signals";

import {
  removeEntity,
  setAllEntities,
  withEntities
} from "@ngrx/signals/entities";

import { CourseService } from "../services/course.service";
import { catchError, EMPTY } from "rxjs";
import { Course } from "../models/course.model";

export const CourseStore = signalStore(

  { providedIn: "root" },

  // Error state
  withState({
    error: ""
  }),

  // Course entity state
  withEntities<Course>(),

  // Store methods
  withMethods((store, svc = inject(CourseService)) => ({

    deleteCourse(id: number) {

      // 1. Save current courses BEFORE changing local state
      const previousSnapshot = store.entities();

      // 2. Remove immediately from the UI
     patchState(
  store,
  removeEntity(id)
);

      // 3. Delete from backend
      svc.delete(id).pipe(

        catchError(err => {

          // 4. Backend rejected the deletion
          // Restore the previous courses
          patchState(
            store,
            setAllEntities(previousSnapshot)
          );

          // 5. Set error message
          patchState(store, {
            error: "Cannot delete course: active student enrollments exist."
          });

          console.error("Delete course failed:", err);

          return EMPTY;
        })

      ).subscribe();
    }

  }))
);