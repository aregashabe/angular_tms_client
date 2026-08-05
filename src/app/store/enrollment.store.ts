import { computed, inject } from '@angular/core';
import {
  signalStore,
  withComputed,
  withMethods,
  patchState,
  withState,
  
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  updateEntity,
  addEntity,
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, concatMap, tap, catchError, EMPTY } from 'rxjs';

import { EnrollmentService } from '../services/enrollment.service';
import { Enrollment } from '../models/enrollment.model';


export const EnrollmentStore = signalStore(
  { providedIn: 'root' },

 withState({
  isLoading: false,
  error: null as string | null,
}),

  withEntities<Enrollment>(),


  withComputed((store) => ({

  pendingCount: computed(() =>
    store.entities()
      .filter(e => e.status === 'Pending')
      .length
  ),

})),


  withMethods((store, api = inject(EnrollmentService)) => ({
    // Load enrollments for a course
    loadEnrollments: rxMethod<void>(
      pipe(

        tap(() =>
          patchState(store, {
            isLoading: true,
            error: null,
          })
        ),
        concatMap(() =>
          api.getAll().pipe(

            tap((rows) =>
              patchState(
                store,
                setAllEntities(rows),
                {
                  isLoading: false,
                }
              )
            ),
            catchError((err) => {

              patchState(store, {
                isLoading: false,
                error: err.message,
              });

              return EMPTY;
            })
          )
        )
      )
    ),

loadEnrollmentsOnce: rxMethod<number>(
  pipe(

    concatMap(() => {

      if (store.entities().length > 0) {

        return EMPTY;

      }


      return api.getAll().pipe(

        tap((rows)=>{

          patchState(
            store,
            setAllEntities(rows),
            {
              isLoading:false,
              
            }
          );

        }),

        catchError(err=>{

          patchState(store,{
            error:err.message,
            isLoading:false
          });

          return EMPTY;

        })

      );

    })

  )
),

createEnrollment: rxMethod<{
  courseId: number;
  studentId: number;
}>(
  pipe(

    tap(() =>
      patchState(store, {
        isLoading: true,
        error: null
      })
    ),


    concatMap(({courseId, studentId}) =>
      api.create(courseId, studentId).pipe(

        tap((enrollment) => {

          patchState(
            store,
            addEntity(enrollment),
            {
              isLoading: false
            }
          );

        }),


        catchError((err) => {

          patchState(store, {
            isLoading: false,
            error: err.message
          });

          return EMPTY;
        })

      )
    )

  )
),
    // Optimistic approve
   approveEnrollment: rxMethod<{
  courseId:number;
  id:number;
}>(
pipe(

  concatMap(({courseId,id}) =>

    api.approve(courseId,id).pipe(

      tap(()=>{

        console.log("Approved ID:", id);

        patchState(
          store,
          updateEntity({
            id,
            changes:{
              status:'Approved'
            }
          })
        );

        console.log(
          "After update:",
          store.entities()
        );

      }),

      catchError(err=>{
        console.log(err);
        return EMPTY;
      })

    )

  )

)
)

  }))
);