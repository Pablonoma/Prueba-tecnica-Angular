import { TestBed } from '@angular/core/testing';
import { InstrumentService } from './instrument';

describe('InstrumentService', () => {
  let service: InstrumentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [InstrumentService] 
    });
    service = TestBed.inject(InstrumentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});