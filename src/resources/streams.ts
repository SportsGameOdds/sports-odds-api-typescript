// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { Stream } from '../core/streaming';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';

/**
 * Get info about Events (includes odds, results, teams, and other metadata)
 */
export class Streams extends APIResource {
  /**
   * Opens a Server-Sent Events stream of the Events matching the query: a snapshot
   * of whole Events, then every change as typed messages. Reconnect with the last
   * token as `since` to resume.
   */
  events(
    query: StreamEventsParams | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Stream<StreamEventsResponse>> {
    return this._client.get('/streams/events', {
      query,
      defaultBaseURL: 'https://stream.sportsgameodds.com/v2',
      ...options,
      headers: buildHeaders([{ Accept: 'text/event-stream' }, options?.headers]),
      stream: true,
    }) as APIPromise<Stream<StreamEventsResponse>>;
  }
}

export type StreamEventsResponse =
  | StreamEventsResponse.StreamConnectedFrame
  | StreamEventsResponse.StreamSnapshotFrame
  | StreamEventsResponse.StreamSnapshotCompleteFrame
  | StreamEventsResponse.StreamChangesFrame
  | StreamEventsResponse.StreamHeartbeatFrame
  | StreamEventsResponse.StreamReconnectFrame;

export namespace StreamEventsResponse {
  export interface StreamConnectedFrame {
    mode: 'snapshot' | 'resume';

    query: StreamConnectedFrame.Query;

    type: 'connected';
  }

  export namespace StreamConnectedFrame {
    export interface Query {
      bookmakerID?: Array<string>;

      eventID?: Array<string>;

      leagueID?: Array<string>;

      oddID?: Array<string>;

      started?: false;
    }
  }

  export interface StreamSnapshotFrame {
    events: Array<StreamSnapshotFrame.Event>;

    type: 'snapshot';
  }

  export namespace StreamSnapshotFrame {
    export interface Event {
      eventID: string;

      [k: string]: unknown;
    }
  }

  export interface StreamSnapshotCompleteFrame {
    token: string;

    type: 'snapshot_complete';
  }

  export interface StreamChangesFrame {
    events: Array<StreamChangesFrame.Event>;

    type: 'changes';

    token?: string;

    dataTime?: number;
  }

  export namespace StreamChangesFrame {
    export interface Event {
      eventID: string;

      messages: Array<
        | Event.StreamOddsMessage
        | Event.StreamOddMessage
        | Event.StreamOddResetMessage
        | Event.StreamSectionMessage
        | Event.StreamEventAddedMessage
        | Event.StreamEventRemovedMessage
        | Event.StreamAliasesMessage
      >;
    }

    export namespace Event {
      export interface StreamOddsMessage {
        bookmakerID: string;

        data: { [key: string]: unknown } | null;

        oddID: string;

        type: 'odds';
      }

      export interface StreamOddMessage {
        data: { [key: string]: unknown } | null;

        oddID: string;

        type: 'odd';
      }

      export interface StreamOddResetMessage {
        oddID: string;

        type: 'odd_reset';
      }

      export interface StreamSectionMessage {
        data: { [key: string]: unknown };

        type: 'status' | 'results' | 'teams' | 'players' | 'info';
      }

      export interface StreamEventAddedMessage {
        data: StreamEventAddedMessage.Data;

        type: 'event_added';
      }

      export namespace StreamEventAddedMessage {
        export interface Data {
          eventID: string;

          [k: string]: unknown;
        }
      }

      export interface StreamEventRemovedMessage {
        reason: 'deleted' | 'started' | 'moved';

        type: 'event_removed';
      }

      export interface StreamAliasesMessage {
        data: Array<string>;

        type: 'aliases';
      }
    }
  }

  export interface StreamHeartbeatFrame {
    token: string;

    dataTime: number;

    type: 'heartbeat';
  }

  export interface StreamReconnectFrame {
    reason: 'max_age' | 'restart' | 'stalled' | 'slow_consumer' | 'epoch_changed' | 'error';

    type: 'reconnect';
  }
}

export interface StreamEventsParams {
  /**
   * A bookmakerID or comma-separated list of bookmakerIDs to include odds for
   */
  bookmakerID?: string;

  /**
   * An eventID or comma-separated list of eventIDs (at most 50) to stream. If an
   * eventID has since changed, the Event which lists it in its aliases is streamed.
   * Overrides leagueID and started
   */
  eventID?: string;

  /**
   * A leagueID or comma-separated list of leagueIDs (at most 20) to stream Events
   * for. A leagueID or an eventID is required
   */
  leagueID?: string;

  /**
   * An exact oddID or comma-separated list of exact oddIDs to include odds for
   */
  oddID?: string;

  /**
   * The token from the last frame that carried one, to resume from. Omit on the
   * first connection
   */
  since?: string;

  /**
   * Only include Events which have not previously started (false). The stream
   * supports only false
   */
  started?: false;
}

export declare namespace Streams {
  export { type StreamEventsResponse as StreamEventsResponse, type StreamEventsParams as StreamEventsParams };
}
