import { TestBed } from '@angular/core/testing';

import { Dataface } from './dataface';

describe('Dataface', () => {
  let service: Dataface;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dataface);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
