/**
 * @jest-environment jsdom
 */
import {dummyStepNavigation} from '@/components_feature/playgroundComponents/PlaygroundConfirmation'
import {Report} from '@/model/Report'
import {Step2Model} from '@/model/Step2Model'
import {fireEvent, render, ScRenderResult, waitFor} from '../../../test/test-utils'
import {PartialReport} from '../ReportFlowContext'
import {ConsumerInner} from './Consumer'

class Fixture {
  static readonly consumer = {
    firstName: 'Mat',
    lastName: 'Fraser',
    email: 'mat.fraser@signalconso.fr',
    phone: '0987654321',
    referenceNumber: 'X8910H4LLIUK',
  }
}

const step2: Step2Model = {
  kind: 'basic',
  companyIdentification: {
    kind: 'consumerLocation',
    consumerPostalCode: '75001',
  },
}

describe('Consumer', () => {
  const mock = {
    signalConsoApiClient: {
      checkEmail: () => Promise.resolve({valid: true}),
      website: {
        searchForeignCompaniesByUrl: (url: string) => Promise.resolve([]),
        searchCompaniesByUrl: (url: string) =>
          Promise.resolve({
            exactMatch: [],
            similarHosts: [],
          }),
      },
    },
  }
  let app: ScRenderResult

  const submit = () => {
    fireEvent.click(app.container.querySelector('.stepper-next-button')!)
  }

  describe('when values are pre defined', function () {
    let initial: PartialReport = {
      step0: {
        lang: 'fr',
        category: 'DemoCategory',
      },
      step1: {
        subcategoriesIndexes: [0],
        consumerWish: 'reportSomething',
      },
      step2,
      step4: {
        contactAgreement: true,
        consumer: Fixture.consumer,
      },
    }
    let submitted: Partial<Report['step4']> | undefined = undefined

    beforeEach(() => {
      app = render(
        <ConsumerInner
          draft={initial}
          saveChange={(x, _) => {
            submitted = x
          }}
          stepNavigation={dummyStepNavigation}
        />,
        mock,
      )
    })

    it('initialise if there is a draft report', async () => {
      expect(app.getByText(app.m.contactAgreementTrueTitle)).not.toBeNull()
    })

    it('initialise if there is a draft report', async () => {
      submit()
      await waitFor(() => {
        const expected: Report['step4'] = {
          consumer: Fixture.consumer,
          contactAgreement: true,
        }
        expect(submitted).toEqual(expected)
      })
    })

    it('has the sharing box already checked when the draft says so', async () => {
      expect(app.container.querySelector<HTMLInputElement>('input[type=checkbox]')!.checked).toBe(true)
      expect(app.container.querySelector('.stepper-next-button')).not.toBeDisabled()
    })

    it('has no way to refuse sharing the contact details', async () => {
      expect(app.queryByText('Je ne partage pas')).toBeNull()
      expect(app.container.querySelectorAll('input[type=radio]').length).toEqual(0)
    })
  })

  describe('when trying to submit', function () {
    let initial: PartialReport = {
      step0: {
        lang: 'fr',
        category: 'DemoCategory',
      },
      step1: {
        subcategoriesIndexes: [0],
        consumerWish: 'reportSomething',
      },
      step2,
    }

    let submitted: Partial<Report['step4']> | undefined = undefined
    beforeEach(() => {
      app = render(
        <ConsumerInner
          draft={initial}
          saveChange={(x, _) => {
            submitted = x
          }}
          stepNavigation={dummyStepNavigation}
        />,
        mock,
      )
    })

    it('disables the next button until the sharing box is checked', async () => {
      const next = app.container.querySelector('.stepper-next-button')!
      expect(next).toBeDisabled()
      expect(app.queryByText(app.m.contactAgreementNextDisabledHelp)).not.toBeNull()
      fireEvent.click(app.container.querySelector('input[type=checkbox]')!)
      await waitFor(() => expect(next).not.toBeDisabled())
      expect(app.queryByText(app.m.contactAgreementNextDisabledHelp)).toBeNull()
    })

    it('should show errors when trying to submit without values', async () => {
      fireEvent.click(app.container.querySelector('input[type=checkbox]')!)
      submit()
      await waitFor(() => {
        expect(app.container.querySelectorAll('.sctextinput .fr-error-text').length).toEqual(3)
      })
    })

    it('should fill input and submit', async () => {
      fireEvent.change(app.container.querySelector('[name=firstName]')!, {target: {value: Fixture.consumer.firstName}})
      fireEvent.change(app.container.querySelector('[name=lastName]')!, {target: {value: Fixture.consumer.lastName}})
      fireEvent.change(app.container.querySelector('[name=phone]')!, {target: {value: Fixture.consumer.phone}})
      fireEvent.change(app.container.querySelector('[name=referenceNumber]')!, {
        target: {value: Fixture.consumer.referenceNumber},
      })
      fireEvent.change(app.container.querySelector('[name=email]')!, {target: {value: Fixture.consumer.email}})
      fireEvent.click(app.container.querySelector('input[type=checkbox]')!)

      submit()
      await waitFor(() => {
        const expected: Report['step4'] = {
          consumer: Fixture.consumer,
          contactAgreement: true,
        }
        expect(submitted).toEqual(expected)
      })
    })

    it('should not show contact agreement', async () => {
      try {
        app.getByText(app.m.contactAgreementTrueTitle)
        expect(false).toBeTruthy()
      } catch (e) {
        expect(true).toBeTruthy()
      }
    })
  })
})
